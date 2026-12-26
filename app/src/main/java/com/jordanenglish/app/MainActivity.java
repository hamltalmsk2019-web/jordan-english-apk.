package com.jordanenglish.app;

import android.app.Activity;
import android.content.Context;
import android.os.Bundle;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.speech.tts.TextToSpeech;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.util.Locale;

public class MainActivity extends Activity implements TextToSpeech.OnInitListener {

    private WebView webView;
    private TextToSpeech tts;
    private boolean ttsReady = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        tts = new TextToSpeech(this, this);

        webView = new WebView(this);
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setMediaPlaybackRequiresUserGesture(false);

        webView.setWebViewClient(new WebViewClient());
        webView.addJavascriptInterface(new NativeTTSBridge(), "AndroidTTS");
        webView.addJavascriptInterface(new NativePrintBridge(), "AndroidPrint");
        webView.loadUrl("file:///android_asset/index.html");

        setContentView(webView);
    }

    @Override
    public void onInit(int status) {
        if (status == TextToSpeech.SUCCESS) {
            int result = tts.setLanguage(Locale.UK);
            if (result == TextToSpeech.LANG_MISSING_DATA || result == TextToSpeech.LANG_NOT_SUPPORTED) {
                tts.setLanguage(Locale.US);
            }
            tts.setSpeechRate(0.85f);
            tts.setPitch(1.1f);
            ttsReady = true;
        }
    }

    public class NativeTTSBridge {
        @JavascriptInterface
        public void speak(String text) {
            speakWithOptions(text, 0.85f, 1.1f);
        }

        @JavascriptInterface
        public void speakWithOptions(String text, float rate, float pitch) {
            runOnUiThread(() -> {
                if (ttsReady && tts != null && text != null) {
                    tts.stop();
                    tts.setSpeechRate(Math.max(0.3f, Math.min(1.5f, rate)));
                    tts.setPitch(Math.max(0.6f, Math.min(1.5f, pitch)));
                    tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "lesson_tts");
                }
            });
        }

        @JavascriptInterface
        public void stop() {
            runOnUiThread(() -> {
                if (tts != null) {
                    tts.stop();
                }
            });
        }
    }

    public class NativePrintBridge {
        @JavascriptInterface
        public void printPage() {
            runOnUiThread(() -> {
                PrintManager printManager = (PrintManager) getSystemService(Context.PRINT_SERVICE);
                String jobName = "ورقة_عمل_إنجليزي_الأردن";
                if (printManager != null && webView != null) {
                    printManager.print(
                        jobName,
                        webView.createPrintDocumentAdapter(jobName),
                        new PrintAttributes.Builder().build()
                    );
                }
            });
        }
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        if (tts != null) {
            tts.stop();
            tts.shutdown();
        }
        super.onDestroy();
    }
}
