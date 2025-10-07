import { createApp } from "vue";
import { Capacitor } from "@capacitor/core";
import { SplashScreen } from "@capacitor/splash-screen";
import App from "./App.vue";

import "./css/app.css";

const app = createApp(App);

app.mount("#app");

// Hide splash screen when app is ready
if (Capacitor.isNativePlatform()) {
  SplashScreen.hide();
}
