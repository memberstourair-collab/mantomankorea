# 맨투맨코리아 iOS 앱 (mantomankorea-ios)

App Store Connect 등록용 iOS 앱 소스입니다. 앱은 `https://mantomankorea.com` 를 띄우는 경량 WKWebView 래퍼입니다.

- 번들 ID: `com.mantomankorea.app`
- 팀 ID: `3933YSU7Q2`
- 버전: 1.0 (빌드 1)
- 프로젝트 생성: [XcodeGen](https://github.com/yonaskolb/XcodeGen) (`xcodegen generate`)
- 빌드·업로드: GitHub Actions `.github/workflows/ios-build.yml` (macos-15 러너, App Store Connect API 키로 자동 서명 → `altool` 업로드)

## 필요한 GitHub Secrets

| 이름 | 값 |
| --- | --- |
| `ASC_KEY_ID` | App Store Connect API 키 ID (10자리) |
| `ASC_ISSUER_ID` | App Store Connect API Issuer ID (UUID) |
| `ASC_KEY_P8` | `.p8` 키 파일 내용 전체 |

시크릿은 저장소에 커밋하지 않습니다. `AuthKey*.p8`, `build/`, `*.xcarchive` 는 `.gitignore` 에 포함됩니다.

## 로컬(맥)에서 빌드

```bash
xcodegen generate
xcodebuild -project MantomanKorea.xcodeproj -scheme MantomanKorea \
  -configuration Release -destination 'generic/platform=iOS' \
  -archivePath build/Mantomankorea.xcarchive archive
```

## 13개 국어

웹사이트가 13개 국어를 지원하므로 앱은 별도 번역 없이 웹 언어 설정을 그대로 사용합니다.
