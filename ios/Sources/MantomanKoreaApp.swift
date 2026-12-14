import SwiftUI
import UIKit
import WebKit

@main
struct MantomanKoreaApp: App {
    var body: some Scene {
        WindowGroup {
            RootView()
        }
    }
}

final class WebViewModel: ObservableObject {
    @Published var isLoading: Bool = true
    @Published var progress: Double = 0
    @Published var errorMessage: String?
    var reloadHandler: (() -> Void)?

    func reload() {
        errorMessage = nil
        isLoading = true
        reloadHandler?()
    }
}

struct RootView: View {
    @StateObject private var model = WebViewModel()

    var body: some View {
        ZStack(alignment: .top) {
            WebView(model: model)
                .ignoresSafeArea(edges: .bottom)

            if model.isLoading && model.errorMessage == nil {
                VStack(spacing: 0) {
                    ProgressView(value: max(model.progress, 0.05))
                        .progressViewStyle(.linear)
                        .tint(Color(red: 0.05, green: 0.49, blue: 0.47))
                }
                .frame(maxWidth: .infinity)
            }

            if let message = model.errorMessage {
                VStack(spacing: 16) {
                    Image(systemName: "wifi.exclamationmark")
                        .font(.system(size: 44))
                        .foregroundColor(Color(red: 0.05, green: 0.49, blue: 0.47))
                    Text("인터넷에 연결하지 못했습니다")
                        .font(.headline)
                    Text(message)
                        .font(.footnote)
                        .foregroundColor(.secondary)
                        .multilineTextAlignment(.center)
                        .padding(.horizontal, 32)
                    Button(action: { model.reload() }) {
                        Text("다시 시도")
                            .fontWeight(.semibold)
                            .padding(.horizontal, 28)
                            .padding(.vertical, 12)
                            .background(Color(red: 0.05, green: 0.49, blue: 0.47))
                            .foregroundColor(.white)
                            .cornerRadius(10)
                    }
                }
                .frame(maxWidth: .infinity, maxHeight: .infinity)
                .background(Color.white)
            }
        }
        .background(Color.white)
    }
}

struct WebView: UIViewRepresentable {
    @ObservedObject var model: WebViewModel

    func makeCoordinator() -> Coordinator {
        Coordinator(model: model)
    }

    func makeUIView(context: Context) -> WKWebView {
        let configuration = WKWebViewConfiguration()
        configuration.allowsInlineMediaPlayback = true
        configuration.mediaTypesRequiringUserActionForPlayback = []
        configuration.allowsAirPlayForMediaPlayback = true
        configuration.defaultWebpagePreferences.allowsContentJavaScript = true
        configuration.websiteDataStore = .default()

        let webView = WKWebView(frame: .zero, configuration: configuration)
        webView.navigationDelegate = context.coordinator
        webView.uiDelegate = context.coordinator
        webView.allowsBackForwardNavigationGestures = true
        webView.scrollView.bounces = true
        webView.scrollView.contentInsetAdjustmentBehavior = .automatic
        webView.isOpaque = false
        webView.backgroundColor = .white
        webView.scrollView.backgroundColor = .white
        webView.customUserAgent = nil

        let refreshControl = UIRefreshControl()
        refreshControl.tintColor = UIColor(red: 0.05, green: 0.49, blue: 0.47, alpha: 1)
        refreshControl.addTarget(context.coordinator, action: #selector(Coordinator.pullToRefresh), for: .valueChanged)
        webView.scrollView.refreshControl = refreshControl

        context.coordinator.webView = webView
        context.coordinator.loadHome()
        return webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}

    static func dismantleUIView(_ uiView: WKWebView, coordinator: Coordinator) {
        uiView.stopLoading()
        uiView.navigationDelegate = nil
        uiView.uiDelegate = nil
    }

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate {
        let model: WebViewModel
        weak var webView: WKWebView?

        static let homeURL = URL(string: "https://mantomankorea.com/")!
        static let allowedHosts: Set<String> = [
            "mantomankorea.com",
            "www.mantomankorea.com",
            "memberstourkorea.com",
            "www.memberstourkorea.com"
        ]

        private var progressObservation: NSKeyValueObservation?

        init(model: WebViewModel) {
            self.model = model
            super.init()
            model.reloadHandler = { [weak self] in
                self?.loadHome()
            }
        }

        func loadHome() {
            guard let webView = webView else { return }
            let request = URLRequest(url: Coordinator.homeURL,
                                     cachePolicy: .useProtocolCachePolicy,
                                     timeoutInterval: 30)
            webView.load(request)
            observeProgress()
        }

        private func observeProgress() {
            guard let webView = webView else { return }
            progressObservation = webView.observe(\.estimatedProgress, options: [.new]) { [weak self] view, _ in
                DispatchQueue.main.async {
                    self?.model.progress = Double(view.estimatedProgress)
                }
            }
        }

        @objc func pullToRefresh() {
            model.errorMessage = nil
            if let webView = webView, webView.url != nil {
                webView.reload()
            } else {
                loadHome()
            }
        }

        // MARK: - Navigation

        func webView(_ webView: WKWebView, didStartProvisionalNavigation navigation: WKNavigation!) {
            model.isLoading = true
            model.errorMessage = nil
        }

        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
            model.isLoading = false
            model.progress = 1
            webView.scrollView.refreshControl?.endRefreshing()
        }

        func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
            handle(error)
        }

        func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
            handle(error)
        }

        private func handle(_ error: Error) {
            let nsError = error as NSError
            model.isLoading = false
            webView?.scrollView.refreshControl?.endRefreshing()
            if nsError.code == NSURLErrorCancelled { return }
            if let urlError = error as? URLError, urlError.code == .cancelled { return }
            if webView?.url != nil && webView?.title?.isEmpty == false && nsError.code == NSURLErrorCancelled {
                return
            }
            model.errorMessage = nsError.localizedDescription
        }

        func webView(_ webView: WKWebView,
                     decidePolicyFor navigationAction: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            guard let url = navigationAction.request.url else {
                decisionHandler(.allow)
                return
            }
            let scheme = (url.scheme ?? "").lowercased()

            if scheme == "http" || scheme == "https" {
                let host = (url.host ?? "").lowercased()
                if Coordinator.allowedHosts.contains(host) {
                    decisionHandler(.allow)
                } else {
                    UIApplication.shared.open(url, options: [:], completionHandler: nil)
                    decisionHandler(.cancel)
                }
                return
            }

            if scheme == "about" || scheme == "data" || scheme == "blob" || scheme == "javascript" {
                decisionHandler(.allow)
                return
            }

            // tel:, mailto:, sms:, kakaotalk:, itms-apps:, and other app schemes
            UIApplication.shared.open(url, options: [:], completionHandler: nil)
            decisionHandler(.cancel)
        }

        // MARK: - New windows (target=_blank etc.)

        func webView(_ webView: WKWebView,
                     createWebViewWith configuration: WKWebViewConfiguration,
                     for navigationAction: WKNavigationAction,
                     windowFeatures: WKWindowFeatures) -> WKWebView? {
            guard let url = navigationAction.request.url else { return nil }
            let scheme = (url.scheme ?? "").lowercased()
            let host = (url.host ?? "").lowercased()
            if (scheme == "http" || scheme == "https"), Coordinator.allowedHosts.contains(host) {
                webView.load(URLRequest(url: url))
            } else {
                UIApplication.shared.open(url, options: [:], completionHandler: nil)
            }
            return nil
        }

        // MARK: - JavaScript dialogs

        func webView(_ webView: WKWebView,
                     runJavaScriptAlertPanelWithMessage message: String,
                     initiatedByFrame frame: WKFrameInfo,
                     completionHandler: @escaping () -> Void) {
            present(message: message, confirm: false) { _ in
                completionHandler()
            }
        }

        func webView(_ webView: WKWebView,
                     runJavaScriptConfirmPanelWithMessage message: String,
                     initiatedByFrame frame: WKFrameInfo,
                     completionHandler: @escaping (Bool) -> Void) {
            present(message: message, confirm: true) { ok in
                completionHandler(ok)
            }
        }

        func webView(_ webView: WKWebView,
                     runJavaScriptTextInputPanelWithPrompt prompt: String,
                     defaultText: String?,
                     initiatedByFrame frame: WKFrameInfo,
                     completionHandler: @escaping (String?) -> Void) {
            let alert = UIAlertController(title: nil, message: prompt, preferredStyle: .alert)
            alert.addTextField { field in
                field.text = defaultText
            }
            alert.addAction(UIAlertAction(title: "취소", style: .cancel) { _ in
                completionHandler(nil)
            })
            alert.addAction(UIAlertAction(title: "확인", style: .default) { _ in
                completionHandler(alert.textFields?.first?.text)
            })
            topViewController()?.present(alert, animated: true)
        }

        private func present(message: String, confirm: Bool, completion: @escaping (Bool) -> Void) {
            let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
            if confirm {
                alert.addAction(UIAlertAction(title: "취소", style: .cancel) { _ in completion(false) })
                alert.addAction(UIAlertAction(title: "확인", style: .default) { _ in completion(true) })
            } else {
                alert.addAction(UIAlertAction(title: "확인", style: .default) { _ in completion(true) })
            }
            topViewController()?.present(alert, animated: true)
        }

        private func topViewController() -> UIViewController? {
            let scenes = UIApplication.shared.connectedScenes
            let windowScene = scenes.first { $0.activationState == .foregroundActive } as? UIWindowScene
                ?? scenes.first as? UIWindowScene
            var controller = windowScene?.windows.first(where: { $0.isKeyWindow })?.rootViewController
            while let presented = controller?.presentedViewController {
                controller = presented
            }
            return controller
        }
    }
}
