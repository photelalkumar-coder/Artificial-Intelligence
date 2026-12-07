# Keep WebView JS bridge
-keepclassmembers class com.aihealthcare.app.MainActivity$AppBridge {
   @android.webkit.JavascriptInterface <methods>;
}
