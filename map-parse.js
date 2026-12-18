/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: map-parse.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  https://mantomankorea.com/rights.html
*/
/* 일정표 파일 판독기 (MTA_PARSE) — xlsx · csv · docx · pptx · pdf 를 브라우저 안에서만 읽습니다 */
/* =====================================================================
   MTA_PARSE — client-side itinerary reader for the Partner Hub.

   Reads .xlsx / .csv / .docx / .pptx / .pdf entirely in the browser:
   Office files are ZIP containers, so a minimal ZIP reader (with the
   browser's own DecompressionStream) opens them and the XML inside is
   scanned for text. PDFs are read by walking the object graph, inflating
   content streams and decoding strings through each font's ToUnicode CMap.

   Nothing leaves the page: no CDN library, no upload, no server.
   Exposes window.MTA_PARSE = { readFile, extract, maxBytes }.
   ===================================================================== */
(function () {
  'use strict';

  var MAX_BYTES = 10 * 1024 * 1024;

  /* ------------------------------------------------------------ helpers */
  function utf8(u8) {
    try { return new TextDecoder('utf-8').decode(u8); }
    catch (e) { return latin1(u8); }
  }
  function latin1(u8) {
    var out = '', i = 0, n = u8.length;
    while (i < n) { out += String.fromCharCode.apply(null, u8.subarray(i, Math.min(i + 8192, n))); i += 8192; }
    return out;
  }
  function decodeText(buf) {
    var u8 = new Uint8Array(buf);
    if (u8[0] === 0xFF && u8[1] === 0xFE) { try { return new TextDecoder('utf-16le').decode(u8.subarray(2)); } catch (e) {} }
    var s = utf8(u8);
    if (s.indexOf('\uFFFD') >= 0) {
      try {
        var alt = new TextDecoder('euc-kr').decode(u8);
        if (alt.indexOf('\uFFFD') < 0) return alt;
      } catch (e2) { /* encoding not supported */ }
    }
    return s.replace(/^\uFEFF/, '');
  }
  function unescapeXml(s) {
    return String(s).replace(/&#x([0-9a-fA-F]+);/g, function (m, h) { return String.fromCodePoint(parseInt(h, 16)); })
      .replace(/&#(\d+);/g, function (m, d) { return String.fromCodePoint(parseInt(d, 10)); })
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'").replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ');
  }
  function stripTags(xml) {
    return unescapeXml(String(xml).replace(/<[^>]*>/g, ''));
  }
  /* PDF text often arrives one text-run per line; glue the tiny fragments
     back so words, dates and "4박5일" stay readable. */
  function reflow(text) {
    var lines = String(text).split('\n'), out = [];
    function cjk(ch) { return /[\uac00-\ud7a3\u4e00-\u9fff\u3040-\u30ff]/.test(ch); }
    lines.forEach(function (raw) {
      var l = raw.trim();
      if (!l) { if (out.length && out[out.length - 1] !== '') out.push(''); return; }
      var prev = out.length ? out[out.length - 1] : '';
      var short = l.length <= 3;
      var punctStart = /^[·)\].,:;!?'"”’%…—–-]/.test(l);
      if (prev && (short || punctStart) && !/^(?:DAY|Day|D)\s*\d/i.test(l) && !/^\d{1,2}$/.test(l)) {
        var a = prev.charAt(prev.length - 1), b = l.charAt(0);
        var space = !(cjk(a) || cjk(b) || /[([“‘']$/.test(a) || /^[)\].,:;!?%]/.test(b));
        out[out.length - 1] = prev + (space ? ' ' : '') + l;
      } else out.push(l);
    });
    return out.join('\n');
  }
  function tidy(text) {
    return String(text || '')
      .replace(/\r\n?/g, '\n').replace(/\u00a0/g, ' ')
      .replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n')
      .replace(/[ \t]{2,}/g, ' ')
      .trim();
  }

  /* --------------------------------------------------------------- zip */
  function findEOCD(u8) {
    var min = Math.max(0, u8.length - 66000);
    for (var i = u8.length - 22; i >= min; i--) {
      if (u8[i] === 0x50 && u8[i + 1] === 0x4b && u8[i + 2] === 0x05 && u8[i + 3] === 0x06) return i;
    }
    return -1;
  }
  function inflateRaw(data) {
    if (typeof DecompressionStream === 'undefined') {
      return Promise.reject({ code: 'browser' });
    }
    try {
      var ds = new DecompressionStream('deflate-raw');
      var stream = new Blob([data]).stream().pipeThrough(ds);
      return new Response(stream).arrayBuffer();
    } catch (e) {
      return Promise.reject({ code: 'browser' });
    }
  }
  function unzip(buf) {
    var u8 = new Uint8Array(buf), dv = new DataView(buf);
    var eocd = findEOCD(u8);
    if (eocd < 0) return Promise.reject({ code: 'zip' });
    var count = dv.getUint16(eocd + 10, true), off = dv.getUint32(eocd + 16, true);
    var entries = [], p = off, i;
    for (i = 0; i < count; i++) {
      if (p + 46 > u8.length || dv.getUint32(p, true) !== 0x02014b50) break;
      var method = dv.getUint16(p + 10, true);
      var csize = dv.getUint32(p + 20, true);
      var nlen = dv.getUint16(p + 28, true);
      var elen = dv.getUint16(p + 30, true);
      var clen = dv.getUint16(p + 32, true);
      var lo = dv.getUint32(p + 42, true);
      entries.push({ name: utf8(u8.subarray(p + 46, p + 46 + nlen)), method: method, csize: csize, lo: lo });
      p += 46 + nlen + elen + clen;
    }
    var jobs = [];
    entries.forEach(function (en) {
      if (en.csize === 0 || en.lo + 30 > u8.length) return;
      if (dv.getUint32(en.lo, true) !== 0x04034b50) return;
      var nl = dv.getUint16(en.lo + 26, true), el = dv.getUint16(en.lo + 28, true);
      var start = en.lo + 30 + nl + el;
      var data = u8.subarray(start, Math.min(start + en.csize, u8.length));
      if (en.method === 0) jobs.push(Promise.resolve([en.name, data]));
      else if (en.method === 8) {
        jobs.push(inflateRaw(data).then(function (out) {
          return [en.name, new Uint8Array(out)];
        }).catch(function () { return null; }));
      }
    });
    return Promise.all(jobs).then(function (pairs) {
      var map = {};
      pairs.forEach(function (pr) { if (pr) map[pr[0]] = pr[1]; });
      return map;
    });
  }

  /* -------------------------------------------------------------- xlsx */
  function xlsxText(zip) {
    var dec = new TextDecoder('utf-8');
    var shared = [];
    if (zip['xl/sharedStrings.xml']) {
      var ss = dec.decode(zip['xl/sharedStrings.xml']);
      var sis = ss.match(/<si\b[\s\S]*?<\/si>/g) || [];
      shared = sis.map(function (si) {
        var ts = si.match(/<t\b[^>]*>([\s\S]*?)<\/t>/g) || [];
        return ts.map(function (t) { return unescapeXml(t.replace(/<[^>]*>/g, '')); }).join('');
      });
    }
    var sheets = Object.keys(zip).filter(function (n) { return /^xl\/worksheets\/sheet\d+\.xml$/.test(n); })
      .sort(function (a, b) { return parseInt(a.match(/sheet(\d+)/)[1], 10) - parseInt(b.match(/sheet(\d+)/)[1], 10); });
    var out = [];
    sheets.forEach(function (name, idx) {
      var xml = dec.decode(zip[name]);
      var rows = xml.match(/<row\b[\s\S]*?<\/row>/g) || [];
      out.push('### ' + (idx + 1) + ' ' + name.split('/').pop());
      rows.forEach(function (row) {
        var cells = row.match(/<c\b[^>]*?(?:\/>|>[\s\S]*?<\/c>)/g) || [];
        var vals = [];
        cells.forEach(function (c) {
          var tAttr = (c.match(/\bt="([^"]+)"/) || [])[1] || '';
          var v = (c.match(/<v>([\s\S]*?)<\/v>/) || [])[1];
          var inline = (c.match(/<is>[\s\S]*?<\/is>/) || [])[0];
          var val = '';
          if (inline) val = stripTags(inline);
          else if (tAttr === 's' && v != null) val = shared[parseInt(v, 10)] || '';
          else if (tAttr === 'inlineStr') val = stripTags(c);
          else if (v != null) val = unescapeXml(v);
          vals.push(val.replace(/\s+/g, ' ').trim());
        });
        var line = vals.join('\t').replace(/\t+$/, '');
        if (line.replace(/\t/g, '').trim()) out.push(line);
      });
      out.push('');
    });
    return out.join('\n');
  }

  /* -------------------------------------------------------------- docx */
  function docxText(zip) {
    var dec = new TextDecoder('utf-8');
    var parts = ['word/document.xml', 'word/header1.xml', 'word/footer1.xml'].filter(function (n) { return zip[n]; });
    var out = parts.map(function (n) {
      var x = dec.decode(zip[n])
        .replace(/<w:tab\b[^>]*\/>/g, '\t')
        .replace(/<w:br\b[^>]*\/>/g, '\n')
        .replace(/<\/w:tc>/g, '\t')
        .replace(/<\/w:tr>/g, '\n')
        .replace(/<\/w:p>/g, '\n');
      return stripTags(x);
    });
    return out.join('\n');
  }

  /* -------------------------------------------------------------- pptx */
  function pptxText(zip) {
    var dec = new TextDecoder('utf-8');
    var slides = Object.keys(zip).filter(function (n) { return /^ppt\/slides\/slide\d+\.xml$/.test(n); })
      .sort(function (a, b) { return parseInt(a.match(/slide(\d+)/)[1], 10) - parseInt(b.match(/slide(\d+)/)[1], 10); });
    var out = [];
    slides.forEach(function (n, i) {
      var x = dec.decode(zip[n])
        .replace(/<a:br\b[^>]*\/>/g, '\n')
        .replace(/<\/a:p>/g, '\n');
      var text = stripTags(x).replace(/[ \t]+/g, ' ');
      out.push('--- Slide ' + (i + 1) + ' ---');
      out.push(text);
    });
    return out.join('\n');
  }

  /* --------------------------------------------------------------- pdf */
  /* A small PDF text reader: object scan → page tree → content stream
     operators (Tj/TJ/Td/T*) with per-font ToUnicode decoding.
     Streams are inflated with the browser's own DecompressionStream. */
  function ascii85(u8) {
    var s = latin1(u8), out = [], i = 0, n = s.length, grp = [], c;
    while (i < n) {
      c = s.charCodeAt(i);
      if (c === 126 && s.charCodeAt(i + 1) === 62) break;              /* ~> */
      if (c === 60 && s.charCodeAt(i + 1) === 126) { i += 2; continue; } /* <~ */
      if (c <= 32) { i++; continue; }
      if (c === 122 && grp.length === 0) { out.push(0, 0, 0, 0); i++; continue; }
      if (c < 33 || c > 117) { i++; continue; }
      grp.push(c - 33);
      if (grp.length === 5) {
        var v = (((grp[0] * 85 + grp[1]) * 85 + grp[2]) * 85 + grp[3]) * 85 + grp[4];
        out.push((v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255);
        grp = [];
      }
      i++;
    }
    if (grp.length) {
      var k = grp.length;
      while (grp.length < 5) grp.push(84);
      var v2 = (((grp[0] * 85 + grp[1]) * 85 + grp[2]) * 85 + grp[3]) * 85 + grp[4];
      var bytes = [(v2 >>> 24) & 255, (v2 >>> 16) & 255, (v2 >>> 8) & 255, v2 & 255];
      for (var b = 0; b < k - 1; b++) out.push(bytes[b]);
    }
    return new Uint8Array(out);
  }
  function inflateZlib(data) {
    if (typeof DecompressionStream === 'undefined') return Promise.reject({ code: 'browser' });
    try {
      var ds = new DecompressionStream('deflate');
      return new Response(new Blob([data]).stream().pipeThrough(ds))
        .arrayBuffer().then(function (b) { return new Uint8Array(b); });
    } catch (e) { return Promise.reject({ code: 'browser' }); }
  }
  function hexToStr(h) {
    var out = '';
    for (var i = 0; i + 4 <= h.length; i += 4) out += String.fromCharCode(parseInt(h.substr(i, 4), 16));
    if (h.length === 2) out += String.fromCharCode(parseInt(h, 16));
    return out;
  }
  function cmapFromStream(txt) {
    var map = {}, m2, c;
    var sec = String(txt).split('beginbfchar');
    for (c = 1; c < sec.length; c++) {
      var body = sec[c].split('endbfchar')[0];
      var reChar = /<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g;
      while ((m2 = reChar.exec(body))) map[parseInt(m2[1], 16)] = hexToStr(m2[2]);
    }
    var sec2 = String(txt).split('beginbfrange');
    for (c = 1; c < sec2.length; c++) {
      var body2 = sec2[c].split('endbfrange')[0];
      var rr = /<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*(?:<([0-9A-Fa-f]+)>|\[([^\]]*)\])/g, mm;
      while ((mm = rr.exec(body2))) {
        var lo = parseInt(mm[1], 16), hi = parseInt(mm[2], 16);
        if (mm[3]) {
          var base = parseInt(mm[3], 16);
          for (var x = lo; x <= hi && x - lo < 65536; x++) map[x] = String.fromCodePoint(base + (x - lo));
        } else if (mm[4]) {
          var items = mm[4].match(/<([0-9A-Fa-f]+)>/g) || [];
          items.forEach(function (it, idx) { map[lo + idx] = hexToStr(it.slice(1, -1)); });
        }
      }
    }
    return map;
  }

  function pdfText(buf) {
    var u8 = new Uint8Array(buf);
    var s = latin1(u8);
    var objs = {}, m;
    var re = /(\d+)\s+0\s+obj\b/g;
    while ((m = re.exec(s))) {
      var num = parseInt(m[1], 10);
      var start = m.index + m[0].length;
      var end = s.indexOf('endobj', start);
      if (end < 0) end = s.length;
      objs[num] = { start: start, end: end, body: s.slice(start, end) };
    }
    function objAt(n) { return objs[n] || null; }
    function streamOf(o) {
      if (!o) return Promise.resolve('');
      var i = o.body.indexOf('stream');
      if (i < 0) return Promise.resolve('');
      var j = i + 6;
      if (o.body.charAt(j) === '\r') j++;
      if (o.body.charAt(j) === '\n') j++;
      var k = o.body.lastIndexOf('endstream');
      if (k < j) k = o.body.length;
      var dict = o.body.slice(0, i);
      var stop = o.start + k;
      while (stop > o.start + j && (u8[stop - 1] === 10 || u8[stop - 1] === 13 || u8[stop - 1] === 32)) stop--;
      var raw = u8.subarray(o.start + j, stop);
      if (/\/ASCII85Decode/.test(dict) || /\/FlateDecode/.test(dict)) {
        /* ReportLab writes [/ASCII85Decode /FlateDecode]: unpack 85, then inflate */
        var chain = Promise.resolve(raw);
        if (/\/ASCII85Decode/.test(dict)) chain = chain.then(function (r) { return ascii85(r); });
        if (/\/FlateDecode/.test(dict)) chain = chain.then(function (r) { return inflateZlib(r); });
        return chain.then(function (out) { return latin1(out); }).catch(function () { return ''; });
      }
      if (/\/Filter/.test(dict)) return Promise.resolve('');
      return Promise.resolve(latin1(raw));
    }

    function fontMapsFor(resDict) {
      var maps = {};
      var fm = /\/Font\s*(?:(\d+)\s+0\s+R|<<([\s\S]*?)>>)/.exec(resDict || '');
      if (!fm) return Promise.resolve(maps);
      var body = fm[2];
      if (!body && fm[1]) {
        var fo = objAt(parseInt(fm[1], 10));
        body = fo ? fo.body : '';
      }
      var jobs = [];
      var pr = /\/([A-Za-z0-9#_.+-]+)\s+(\d+)\s+0\s+R/g, pm;
      while ((pm = pr.exec(body || ''))) {
        (function (name, fnum) {
          var font = objAt(fnum);
          if (!font) return;
          var tu = /\/ToUnicode\s+(\d+)\s+0\s+R/.exec(font.body);
          if (!tu) return;
          jobs.push(streamOf(objAt(parseInt(tu[1], 10))).then(function (cm) {
            if (cm) maps[name] = cmapFromStream(cm);
          }));
        })(pm[1], parseInt(pm[2], 10));
      }
      return Promise.all(jobs).then(function () { return maps; });
    }

    function pageList() {
      var pages = [];
      var cats = /\/Type\s*\/Catalog\b[\s\S]{0,600}?\/Pages\s+(\d+)\s+0\s+R/.exec(s);
      var seen = {};
      function walk(n, depth) {
        if (depth > 40 || seen[n]) return;
        seen[n] = 1;
        var o = objAt(n);
        if (!o) return;
        if (/\/Type\s*\/Page\b/.test(o.body) && !/\/Type\s*\/Pages\b/.test(o.body)) { pages.push(o); return; }
        var kids = /\/Kids\s*\[([\s\S]*?)\]/.exec(o.body);
        if (!kids) return;
        var kr = /(\d+)\s+0\s+R/g, km;
        while ((km = kr.exec(kids[1]))) walk(parseInt(km[1], 10), depth + 1);
      }
      if (cats) walk(parseInt(cats[1], 10), 0);
      if (!pages.length) {
        Object.keys(objs).forEach(function (k) {
          var o = objs[k];
          if (/\/Type\s*\/Page\b/.test(o.body) && !/\/Type\s*\/Pages\b/.test(o.body)) pages.push(o);
        });
      }
      return pages;
    }

    function decodeString(str, fmap) {
      var out = '';
      for (var i = 0; i < str.length; i++) {
        var code = str.charCodeAt(i) & 0xFF;
        if (fmap && fmap[code] !== undefined) out += fmap[code];
        else if (code >= 32 && code < 127) out += String.fromCharCode(code);
        else if (code === 10 || code === 13 || code === 9) out += ' ';
      }
      return out;
    }

    function contentText(content, maps) {
      var out = [], line = '', cur = null, i = 0, n = content.length, lastY;
      var stack = [];
      function flush() { if (line.trim()) out.push(line.replace(/\s+$/, '')); line = ''; }
      function show(str) { line += decodeString(str, cur); }
      while (i < n) {
        var ch = content.charAt(i);
        if (ch === '%') { while (i < n && content.charAt(i) !== '\n') i++; continue; }
        if (ch === ' ' || ch === '\n' || ch === '\r' || ch === '\t') { i++; continue; }
        if (ch === '(') {
          var depth = 1, buf = ''; i++;
          while (i < n && depth > 0) {
            var c = content.charAt(i);
            if (c === '\\') {
              var nx = content.charAt(i + 1);
              if (nx === 'n') { buf += '\n'; i += 2; continue; }
              if (nx === 'r') { buf += '\r'; i += 2; continue; }
              if (nx === 't') { buf += '\t'; i += 2; continue; }
              if (nx === 'b' || nx === 'f') { i += 2; continue; }
              if (nx >= '0' && nx <= '7') {
                var oct = '', k = i + 1;
                while (k < n && oct.length < 3 && content.charAt(k) >= '0' && content.charAt(k) <= '7') { oct += content.charAt(k); k++; }
                buf += String.fromCharCode(parseInt(oct, 8) & 0xFF); i = k; continue;
              }
              buf += nx; i += 2; continue;
            }
            if (c === '(') { depth++; buf += c; i++; continue; }
            if (c === ')') { depth--; if (depth === 0) { i++; break; } buf += c; i++; continue; }
            buf += c; i++;
          }
          stack.push({ t: 'str', v: buf });
          continue;
        }
        if (ch === '<' && content.charAt(i + 1) !== '<') {
          var end = content.indexOf('>', i);
          if (end < 0) break;
          var hex = content.slice(i + 1, end).replace(/[^0-9A-Fa-f]/g, '');
          if (hex.length % 2) hex = '0' + hex;
          var sb = '';
          for (var h = 0; h < hex.length; h += 2) sb += String.fromCharCode(parseInt(hex.substr(h, 2), 16));
          stack.push({ t: 'str', v: sb });
          i = end + 1; continue;
        }
        if (ch === '<' && content.charAt(i + 1) === '<') {
          var d2 = 0, j2 = i;
          while (j2 < n) {
            if (content.charAt(j2) === '<' && content.charAt(j2 + 1) === '<') { d2++; j2 += 2; continue; }
            if (content.charAt(j2) === '>' && content.charAt(j2 + 1) === '>') { d2--; j2 += 2; if (!d2) break; continue; }
            j2++;
          }
          i = j2; continue;
        }
        if (ch === '[') { stack.push({ t: 'arr', v: [] }); i++; continue; }
        if (ch === ']') {
          var arr = [];
          while (stack.length && stack[stack.length - 1].t !== 'arr') arr.unshift(stack.pop());
          if (stack.length) stack.pop();
          stack.push({ t: 'arrv', v: arr });
          i++; continue;
        }
        if (ch === '/') {
          var nm = /^\/([^\s\/\[\]<>(){}%]*)/.exec(content.slice(i)) || ['', ''];
          stack.push({ t: 'name', v: nm[1] });
          i += nm[0].length; continue;
        }
        if (/[-+.\d]/.test(ch)) {
          var num2 = /^[-+]?\d*\.?\d+/.exec(content.slice(i));
          if (num2 && num2[0]) { stack.push({ t: 'num', v: parseFloat(num2[0]) }); i += num2[0].length; continue; }
        }
        var op = /^[A-Za-z'"*][A-Za-z0-9'"*]*/.exec(content.slice(i));
        if (!op) { i++; continue; }
        var o = op[0]; i += o.length;
        if (o === 'Tf') {
          var nm3 = null;
          for (var k2 = stack.length - 1; k2 >= 0; k2--) if (stack[k2].t === 'name') { nm3 = stack[k2].v; break; }
          cur = (nm3 && maps[nm3]) ? maps[nm3] : null;
        } else if (o === 'Tj' || o === 'TJ' || o === "'" || o === '"') {
          if (o === "'" || o === '"') flush();
          var top = stack[stack.length - 1];
          if (top && top.t === 'str') show(top.v);
          else if (top && top.t === 'arrv') {
            top.v.forEach(function (el, idx) {
              if (el.t === 'str') show(el.v);
              else if (el.t === 'num' && el.v < -180 && idx) line += ' ';
            });
          }
        } else if (o === 'Td' || o === 'TD') {
          var nums = [];
          for (var k3 = stack.length - 1; k3 >= 0 && nums.length < 2; k3--) if (stack[k3].t === 'num') nums.unshift(stack[k3].v);
          var tx = nums[0] || 0, ty = nums[1] || 0;
          if (Math.abs(ty) > 0.1) flush();
          else if (tx > 0.5 && line && !/\s$/.test(line)) line += ' ';
        } else if (o === 'T*') { flush(); }
        else if (o === 'Tm') {
          var nums2 = [];
          for (var k4 = stack.length - 1; k4 >= 0 && nums2.length < 6; k4--) if (stack[k4].t === 'num') nums2.unshift(stack[k4].v);
          if (nums2.length === 6) {
            if (lastY !== undefined && Math.abs(lastY - nums2[5]) > 0.5) flush();
            lastY = nums2[5];
          }
        } else if (o === 'ET') { /* keep the line open: a table row is many BT/ET blocks */ }
        var keep = [];
        for (var s2 = 0; s2 < stack.length; s2++) {
          if (stack[s2].t === 'str' || stack[s2].t === 'num' || stack[s2].t === 'name') continue;
          keep.push(stack[s2]);
        }
        stack = keep;
      }
      flush();
      return out.join('\n');
    }

    var pages = pageList();
    var chunks = [];
    var chain = Promise.resolve();
    pages.forEach(function (page) {
      chain = chain.then(function () {
        var res = '';
        var rIn = /\/Resources\s*(?:(\d+)\s+0\s+R|<<)/.exec(page.body);
        if (rIn) {
          if (rIn[1]) {
            var ro = objAt(parseInt(rIn[1], 10));
            res = ro ? ro.body : '';
          } else {
            var pos = rIn.index + rIn[0].length - 2, d3 = 0, q = pos;
            while (q < page.body.length) {
              if (page.body.charAt(q) === '<' && page.body.charAt(q + 1) === '<') { d3++; q += 2; continue; }
              if (page.body.charAt(q) === '>' && page.body.charAt(q + 1) === '>') { d3--; q += 2; if (!d3) break; continue; }
              q++;
            }
            res = page.body.slice(pos, q);
          }
        }
        var cs = /\/Contents\s*(?:\[\s*([\d\s0R]+)\]|(\d+)\s+0\s+R)/.exec(page.body);
        var contentChain;
        if (cs && cs[1]) {
          var rr = /(\d+)\s+0\s+R/g, rm, numsCS = [];
          while ((rm = rr.exec(cs[1]))) numsCS.push(parseInt(rm[1], 10));
          contentChain = Promise.all(numsCS.map(function (num3) { return streamOf(objAt(num3)); }))
            .then(function (parts) { return parts.join('\n'); });
        } else if (cs) {
          contentChain = streamOf(objAt(parseInt(cs[2], 10)));
        } else {
          contentChain = Promise.resolve('');
        }
        return Promise.all([fontMapsFor(res), contentChain]).then(function (both) {
          if (window.__pdfDiag) window.__pdfDiag.push({ resLen: res.length, cs: !!cs, contentLen: both[1].length, maps: Object.keys(both[0]).length, head: both[1].slice(0, 80) });
          chunks.push(contentText(both[1], both[0]));
        });
      });
    });
    return chain.then(function () { return reflow(chunks.join('\n\n')); });
  }

  /* ------------------------------------------------------------- reader */
  function result(name, kind, text) {
    return { name: name, kind: kind, text: tidy(text), chars: tidy(text).length };
  }
  function readFile(file) {
    return readFile.promise(file);
  }
  readFile.promise = function (file) {
    return new Promise(function (resolve, reject) {
      var name = file.name || 'itinerary';
      var ext = (name.split('.').pop() || '').toLowerCase();
      if (file.size > MAX_BYTES) { reject({ code: 'tooBig', name: name }); return; }
      if (ext === 'xls') { reject({ code: 'xls', name: name }); return; }
      if (['xlsx', 'csv', 'docx', 'pptx', 'pdf', 'txt'].indexOf(ext) < 0) { reject({ code: 'type', name: name }); return; }
      var reader = new FileReader();
      reader.onerror = function () { reject({ code: 'readFail', name: name }); };
      reader.onload = function () {
        var buf = reader.result;
        if (ext === 'csv' || ext === 'txt') { resolve(result(name, ext, decodeText(buf))); return; }
        if (ext === 'pdf') {
          pdfText(buf).then(function (txt) {
            if (!txt || txt.replace(/[^0-9A-Za-z가-힣]/g, '').length < 8) reject({ code: 'readFail', name: name });
            else resolve(result(name, 'pdf', txt));
          }).catch(function () { reject({ code: 'readFail', name: name }); });
          return;
        }
        unzip(buf).then(function (zip) {
          var text = ext === 'xlsx' ? xlsxText(zip) : ext === 'docx' ? docxText(zip) : pptxText(zip);
          if (!text || text.replace(/[^0-9A-Za-z가-힣]/g, '').length < 8) reject({ code: 'readFail', name: name });
          else resolve(result(name, ext, text));
        }).catch(function (err) { reject({ code: (err && err.code) || 'readFail', name: name }); });
      };
      reader.readAsArrayBuffer(file);
    });
  };

  /* ---------------------------------------------------------- extraction */
  var REGIONS = [
    { key: 'malaysia', scope: 'outbound', words: ['말레이시아', '쿠칭', 'kuching', 'kch', 'bki', '보르네오', 'borneo', '사라왁', 'sarawak', '코타키나발루', 'kk'] },
    { key: 'japan', scope: 'outbound', words: ['일본', 'japan', '오사카', 'osaka', 'kix', '교토', 'kyoto', '도쿄', 'tokyo', 'nrt', '하네다', '후쿠오카', 'fukuoka', '삿포로', 'sapporo', '나라', 'nara'] },
    { key: 'vietnam', scope: 'outbound', words: ['베트남', 'vietnam', '다낭', 'da nang', 'danang', 'dad', '호이안', 'hoi an', '하노이', 'hanoi', '호치민', 'ho chi minh', 'sgn', '나트랑'] },
    { key: 'thailand', scope: 'outbound', words: ['태국', 'thailand', '방콕', 'bangkok', 'bkk', '푸켓', 'phuket', '치앙마이', 'chiang mai'] },
    { key: 'taiwan', scope: 'outbound', words: ['대만', 'taiwan', '타이베이', 'taipei', 'tpe', '가오슝'] },
    { key: 'philippines', scope: 'outbound', words: ['필리핀', 'philippines', '세부', 'cebu', '보라카이', 'boracay', '마닐라'] },
    { key: 'china', scope: 'outbound', words: ['중국', 'china', '상하이', 'shanghai', '베이징', 'beijing', '칭다오', '장자제'] },
    { key: 'seoul', scope: 'inbound', words: ['서울', 'seoul', '인천', 'incheon', 'icn', 'gmp', '김포', '명동', '경복궁'] },
    { key: 'busan', scope: 'inbound', words: ['부산', 'busan', 'pus', '해운대', 'haeundae', '감천'] },
    { key: 'jeju', scope: 'inbound', words: ['제주', 'jeju', 'cju', '서귀포', 'seogwipo', '성산'] },
    { key: 'gyeongju', scope: 'inbound', words: ['경주', 'gyeongju', '불국사', '첨성대'] },
    { key: 'gangwon', scope: 'inbound', words: ['강원', '평창', 'pyeongchang', '춘천', '속초', '설악'] },
    { key: 'jeonju', scope: 'inbound', words: ['전주', 'jeonju', '한옥마을', '전북'] },
    { key: 'yeosu', scope: 'inbound', words: ['여수', 'yeosu', '순천', '남해'] },
    { key: 'gyeongbuk', scope: 'inbound', words: ['안동', 'andong', '경북', '하회'] }
  ];
  var AIRPORTS = ['ICN', 'GMP', 'PUS', 'CJU', 'TAE', 'KWJ', 'RSU', 'KPO', 'YNY', 'BKI', 'KCH', 'NRT', 'HND', 'KIX', 'ITM', 'FUK', 'CTS', 'OKA', 'DAD', 'SGN', 'HAN', 'BKK', 'TPE', 'CEB', 'PVG', 'PEK'];
  var AIRLINES = ['KE', 'OZ', '7C', 'LJ', 'BX', 'TW', 'AK', 'D7', 'MH', 'VJ', 'VN', 'JL', 'NH', 'MM', 'IT', 'TR', 'CI', 'BR', 'TG', 'SQ', 'CX', 'MU', 'CA'];

  function scoreScope(text) {
    var low = text.toLowerCase(), ob = 0, ib = 0;
    REGIONS.forEach(function (r) {
      var hit = 0;
      r.words.forEach(function (w) { if (low.indexOf(w) >= 0) hit += 1; });
      if (!hit) return;
      if (r.scope === 'outbound') ob += hit * 2; else ib += hit;
    });
    if (/해외|outbound|overseas|international|해외여행/.test(low)) ob += 2;
    if (/인바운드|inbound|한국\s*여행|korea\s*tour/.test(low)) ib += 2;
    return ob > ib ? 'outbound' : 'inbound';
  }
  function detectRegion(text, scope) {
    var low = text.toLowerCase(), best = null, bestScore = 0;
    REGIONS.forEach(function (r) {
      if (r.scope !== scope) return;
      var s = 0;
      r.words.forEach(function (w) { var i = low.indexOf(w); if (i >= 0) s += Math.max(1, 6 - Math.floor(i / 400)); });
      if (s > bestScore) { bestScore = s; best = r; }
    });
    return best ? best.key : (scope === 'outbound' ? 'other' : 'seoul');
  }
  function detectDuration(text) {
    var m = /(\d{1,2})\s*박\s*(\d{1,2})\s*일/.exec(text);
    if (m) return { nights: parseInt(m[1], 10), days: parseInt(m[2], 10) };
    m = /(\d{1,2})\s*N\s*(\d{1,2})\s*D/i.exec(text);
    if (m) return { nights: parseInt(m[1], 10), days: parseInt(m[2], 10) };
    m = /(\d{1,2})\s*(?:nights?)\D{0,8}(\d{1,2})\s*(?:days?)/i.exec(text);
    if (m) return { nights: parseInt(m[1], 10), days: parseInt(m[2], 10) };
    var maxDay = 0, dm, dre = /(?:DAY|Day|day|D)\s*[-–]?\s*(\d{1,2})\b/g;
    while ((dm = dre.exec(text))) maxDay = Math.max(maxDay, parseInt(dm[1], 10));
    var im, ire = /(?:^|\n)\s*(?:제\s*)?(\d{1,2})\s*일차/g;
    while ((im = ire.exec(text))) maxDay = Math.max(maxDay, parseInt(im[1], 10));
    if (maxDay >= 2 && maxDay <= 20) return { nights: maxDay - 1, days: maxDay };
    m = /(\d{1,2})\s*(?:days?|일)\b/i.exec(text);
    if (m) { var d = parseInt(m[1], 10); if (d >= 1 && d <= 20) return { nights: Math.max(0, d - 1), days: d }; }
    return { nights: 0, days: 0 };
  }
  function detectTitle(lines) {
    var i, l;
    for (i = 0; i < Math.min(lines.length, 40); i++) {
      l = lines[i];
      var m = /^(?:상품명|투어명|여행상품명|상품\s*이름|제목|title|product\s*name|tour\s*name)\s*[:：]?\s+(.+)$/i.exec(l);
      if (m) return m[1].trim().slice(0, 120);
    }
    var patterns = [/(?:팸투어|fam\s*tour)/i, /(?:투어|tour\b)/i, /(?:여행|travel|trip)/i];
    for (var p = 0; p < patterns.length; p++) {
      for (i = 0; i < Math.min(lines.length, 30); i++) {
        l = lines[i];
        if (l.length >= 8 && l.length <= 90 && patterns[p].test(l) &&
            !/^(?:day|d)\s*\d/i.test(l) && !/^[-–•·]/.test(l) &&
            !/^\d/.test(l) && !/^https?:/.test(l)) return l.replace(/\s{2,}/g, ' ').trim();
      }
    }
    for (i = 0; i < Math.min(lines.length, 15); i++) {
      l = lines[i];
      if (l.length >= 8 && l.length <= 90 && !/^[-–•·\d]/.test(l)) return l.trim();
    }
    return lines[0] ? lines[0].slice(0, 90) : '';
  }
  function detectFlights(text) {
    var lines = text.split('\n').map(function (v) { return v.replace(/\s+/g, ' ').trim(); });
    function airportsIn(l) {
      var out = [];
      AIRPORTS.forEach(function (a) {
        if (new RegExp('(^|[^A-Z])' + a + '([^A-Z]|$)').test(l)) out.push(a);
      });
      return out;
    }
    var raw = [], pts = [];
    lines.forEach(function (l, idx) {
      if (!l || l.length > 140 || /^(?:day|d)\s*\d/i.test(l)) return;
      var times = l.match(/\d{1,2}:\d{2}/g) || [];
      var aps = airportsIn(l);
      if (!times.length) return;
      var airline = AIRLINES.some(function (a) { return new RegExp('(^|[^A-Z0-9])' + a + '\\s?\\d{2,4}([^0-9]|$)').test(l); });
      var hint = airline || /→|출발|도착|flight/i.test(l);
      if (!hint) return;
      if (times.length >= 2 && aps.length >= 1 && l.length <= 90) { raw.push(l); return; }
      if (aps.length) {
        pts.push({ t: times[0], a: aps[0], i: idx });
      } else {
        var nx = lines[idx + 1] || '';
        var na = airportsIn(nx);
        if (na.length) pts.push({ t: times[0], a: na[0], i: idx });
      }
    });
    var seen = {}, seq = [];
    pts.forEach(function (p) {
      var k = p.t + p.a;
      if (seen[k]) return;
      seen[k] = 1;
      seq.push(p);
    });
    var segs = [], i;
    for (i = 0; i < seq.length; i++) {
      var p1 = seq[i], p2 = seq[i + 1];
      if (p2 && p2.a !== p1.a && Math.abs(p2.i - p1.i) <= 10) {
        segs.push(p1.t + ' ' + p1.a + ' → ' + p2.t + ' ' + p2.a);
        i++;
      } else {
        segs.push(p1.t + ' ' + p1.a);
      }
    }
    var out = raw.concat(segs), final = [], seen2 = {}, seenTimes = {};
    out.forEach(function (f) {
      var k = f.replace(/\s+/g, '');
      var tkey = (f.match(/\d{1,2}:\d{2}/g) || []).join('-');
      if (seen2[k] || (tkey && seenTimes[tkey])) return;
      seen2[k] = 1;
      if (tkey) seenTimes[tkey] = 1;
      final.push(f);
    });
    return final.slice(0, 6);
  }
  function detectItinerary(lines) {
    var days = [];
    var cur = null;
    var reDay = /^(?:[-–•·*]\s*)?(?:(?:day|Day|DAY)\s*[-–:.]?\s*(\d{1,2})\b|(\d{1,2})\s*일차|제\s*(\d{1,2})\s*일|D\s?(\d{1,2})\b|(\d{1,2})\s*일\s*[\(\[])/;
    for (var i = 0; i < lines.length; i++) {
      var l = lines[i].replace(/\t/g, ' ').trim();
      if (!l) continue;
      if (/\d{1,2}\s*월\s*\d{1,2}\s*일/.test(l) || /\d{1,2}\s*일\s*\((?:월|화|수|목|금|토|일)\)/.test(l)) continue;
      var trow = /^(\d{1,2})\s+(?=\d{1,2}:\d{2})/.exec(l);
      if (trow) {
        var tn = parseInt(trow[1], 10);
        if (tn >= 1 && tn <= 25 && (!days.length || tn === days[days.length - 1].n || tn === days.length + 1 || tn > days[days.length - 1].n)) {
          if (!days.length || tn > days[days.length - 1].n || tn === days.length + 1) {
            cur = { n: tn, head: '', items: [] };
            days.push(cur);
          }
          var rest = l.replace(/^\d{1,2}\s+/, '');
          if (cur && rest) cur.items.push(rest.slice(0, 160));
          continue;
        }
      }
      if (/^---\s*Slide\s*\d+\s*---$/i.test(l)) continue;
      var m = reDay.exec(l);
      if (m) {
        var n = parseInt(m[1] || m[2] || m[3] || m[4] || m[5], 10);
        if (n >= 1 && n <= 25 && (!days.length || n === days.length + 1 || n > days[days.length - 1].n)) {
          cur = { n: n, head: l.replace(reDay, '').replace(/^[\s:：\-–|]+/, '').trim(), items: [] };
          days.push(cur);
          if (!cur.head && i + 1 < lines.length) {
            var nx = lines[i + 1].replace(/\t/g, ' ').trim();
            if (nx && nx.length <= 26 && !/^\d{1,2}:\d{2}/.test(nx)) { cur.head = nx; i++; }
          }
          continue;
        }
      }
      if (!cur) continue;
      if (cur.items.length >= 14) continue;
      if (/^(?:page|p\.)\s*\d+$/i.test(l)) continue;
      if (/^\d{1,3}$/.test(l)) continue;
      if (/^(?:members\s*tour|멤버스\s*투어|mta)\b/i.test(l) && l.length < 40) continue;
      cur.items.push(l.slice(0, 160));
    }
    return days.map(function (d) {
      var head = d.head || '';
      if (/^\d{1,2}\s*월$/.test(head) || /^\d{1,2}\.\d{1,2}/.test(head)) head = '';
      var its = [];
      d.items.forEach(function (x) {
        if (/^\d{1,2}:\d{2}$/.test(x)) { its.push(x); return; }
        if (its.length && /^\d{1,2}:\d{2}$/.test(its[its.length - 1])) its[its.length - 1] += ' ' + x;
        else its.push(x);
      });
      return { n: d.n, title: head, items: joinFragments(its) };
    });
  }
  function sectionAfter(lines, starters, stoppers) {
    var best = [];
    for (var i = 0; i < lines.length; i++) {
      var l = lines[i].trim();
      if (!starters.test(l) || l.length > 60) continue;
      if (/포함\s*[·\/,]\s*불포함|불포함\s*[·\/,]\s*포함/.test(l)) continue;  /* a combined heading */
      var out = [];
      var inline = l.replace(starters, '').replace(/^[\s:：\-–]+/, '').trim();
      if (inline.length > 1) out.push(inline);
      for (var j = i + 1; j < lines.length && out.length < 16; j++) {
        var v = lines[j].trim();
        if (!v) { if (out.length) break; else continue; }
        if (stoppers.test(v)) break;
        if (/^(?:day|Day|DAY)\s*\d/i.test(v)) break;
        if (/^\d{1,2}\s+\S/.test(v) && v.length < 30) break;    /* a table-of-contents row */
        if (/^(?:포함|불포함|included|excluded|준비사항|참가\s*대상|유의사항|문의)/i.test(v) && v.length < 20) break;
        v = v.replace(/^(?:[A-Za-z]\s){2,}[A-Za-z]?\s*/, '');       /* I N C L U D E D + */
        if (!v) continue;
        var item = v.replace(/^[-–•·*]\s*/, '').trim();
        if (item.length >= 2) out.push(item.slice(0, 140));
      }
      out = joinFragments(out);
      if (out.length > best.length) best = out;
    }
    return best;
  }
  /* table layouts break one bullet across several lines: glue them back */
  function joinFragments(items) {
    var out = [];
    items.forEach(function (it) {
      var v = String(it).trim();
      if (!v) return;
      var prev = out.length ? out[out.length - 1] : '';
      var dangling = prev && (/[·、,&\/,]$/.test(prev) || /^(?:\d{1,3}|[가-힣]|\()$/.test(prev) || prev.length < 3);
      if (dangling && prev) {
        out[out.length - 1] = prev.replace(/[·、,&\/,]$/, '') + ' ' + v;
      } else out.push(v);
    });
    return out.filter(function (v) { return v.replace(/[^0-9A-Za-z가-힣]/g, '').length >= 2; });
  }
  function detectPrice(text) {
    var m, i;
    var patterns = [
      /(?:공급가|공급\s*가|net\s*price|net\s*rate|원가)[^\d]{0,14}([0-9][0-9,\.]{2,})/i,
      /(?:판매가|selling\s*price|성인\s*1?\s*인|1\s*인\s*기준|per\s*person|요금)[^\d]{0,14}([0-9][0-9,\.]{2,})/i,
      /([0-9]{1,3}(?:,[0-9]{3})+)\s*(?:원|KRW|₩)/,
      /(?:price|rate|fare|가격|비용|요금)\s*[:：]?\s*(?:KRW|₩)?\s*([0-9][0-9,.]{2,})/i,
      /(?:KRW|₩)\s*([0-9][0-9,.]{3,})/i
    ];
    for (i = 0; i < patterns.length; i++) {
      m = patterns[i].exec(text);
      if (m) {
        var n = parseInt(m[1].replace(/[,\.]/g, ''), 10);
        if (n >= 10000 && n <= 100000000) return n;
      }
    }
    /* a USD tip or fee is not a product price: only KRW amounts above are used */
    return 0;
  }
  function photoFor(region, scope) {
    var map = {
      malaysia: 'kuching-hero.webp', japan: 'outbound-osaka.webp', vietnam: 'outbound-danang.webp',
      thailand: 'outbound-danang.webp', taiwan: 'outbound-osaka.webp', philippines: 'outbound-danang.webp',
      china: 'outbound-osaka.webp', seoul: 'hero-seoul.webp', busan: 'tour-1n03-busan.webp',
      jeju: 'tour-2n02-jeju.webp', gyeongju: 'tour-1n01-gyeongju.webp', gangwon: 'tour-d01-pyeongchang.webp',
      jeonju: 'tour-1n02-jeonju.webp', yeosu: 'tour-2n01-yeosu.webp', gyeongbuk: 'tour-d02-andong.webp',
      other: scope === 'outbound' ? 'outbound-osaka.webp' : 'hero-seoul.webp'
    };
    return map[region] || (scope === 'outbound' ? 'outbound-osaka.webp' : 'hero-seoul.webp');
  }

  function extract(text) {
    var raw = String(text || '');
    var lines = raw.split('\n').map(function (s) { return s.replace(/\s+/g, ' ').trim(); }).filter(function (s, i, a) { return s || (a[i - 1] && a[i - 1] !== ''); });
    var scope = scoreScope(raw);
    var region = detectRegion(raw, scope);
    var dur = detectDuration(raw);
    var title = detectTitle(lines.filter(function (l) { return l; }));
    var flights = detectFlights(raw);
    var days = detectItinerary(lines);
    var inc = sectionAfter(lines, /^(?:포함\s*사항|포함|included|inclusions|includes|包含|含まれるもの|Включено|Incluye)\s*[:：\-]?/i,
      /^(?:불포함|불포함\s*사항|not\s*included|excluded|exclusions|不包含|含まれない|Не\s*включено|No\s*incluye)\s*[:：\-]?/i);
    var exc = sectionAfter(lines, /^(?:불포함\s*사항|불포함|not\s*included|excluded|exclusions|不包含|含まれない|Не\s*включено|No\s*incluye)\s*[:：\-]?/i,
      /^(?:포함\s*사항|포함|included|inclusions|includes|包含|含まれるもの|Включено|Incluye)\s*[:：\-]?/i);
    var price = detectPrice(raw);
    return {
      scope: scope,
      region: region,
      title: title,
      nights: dur.nights,
      days: dur.days,
      flights: flights,
      itinerary: days,
      includes: inc,
      excludes: exc,
      price: price,
      photo: photoFor(region, scope),
      chars: raw.length
    };
  }

  window.MTA_PARSE = { readFile: readFile, extract: extract, maxBytes: MAX_BYTES, regions: REGIONS, _pdfText: pdfText,
    _inflate: function (u8) { return inflateZlib(u8).then(function (o) { return o.length; }).catch(function (e) { return 'ERR:' + JSON.stringify(e); }); },
    _probe: function (buf) {
      var u8 = new Uint8Array(buf), s = latin1(u8), objs = {}, m;
      var re = /(\d+)\s+0\s+obj\b/g;
      while ((m = re.exec(s))) {
        var n = parseInt(m[1], 10), st = m.index + m[0].length, en = s.indexOf('endobj', st);
        objs[n] = { start: st, body: s.slice(st, en < 0 ? s.length : en) };
      }
      var nums = Object.keys(objs), first = null;
      for (var i = 0; i < nums.length; i++) {
        var o = objs[nums[i]];
        var si = o.body.indexOf('stream');
        if (si >= 0) { first = { num: nums[i], dict: o.body.slice(0, si), k: o.body.lastIndexOf('endstream') }; break; }
      }
      var pageNum = null;
      for (var j = 0; j < nums.length; j++) {
        if (/\/Type\s*\/Page\b/.test(objs[nums[j]].body)) { pageNum = nums[j]; break; }
      }
      var pb = pageNum ? objs[pageNum].body : '';
      return { objs: nums.length, maxNum: Math.max.apply(null, nums.map(Number)), firstStream: first, pageNum: pageNum, page: pb.slice(0, 500) };
    } };

})();
