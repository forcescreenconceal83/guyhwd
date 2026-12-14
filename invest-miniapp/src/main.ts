// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createSSRApp } from "vue";
import App from "./App.vue";
export function createApp() {
  const app = createSSRApp(App);
  return {
    app,
  };
}
