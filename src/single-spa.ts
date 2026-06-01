import { h, createApp } from "vue";
import "element-plus/dist/index.css";
import "@fortawesome/fontawesome-free/css/all.css";
import "@vue-flow/core/dist/style.css";
import "@vue-flow/core/dist/theme-default.css";
import "@vue-flow/controls/dist/style.css";
import "./styles/global.scss";
import singleSpaVue from "single-spa-vue";

import { pinia } from "./pinia";

import App from "./App.vue";

const lifecycles = singleSpaVue({
  createApp,
  appOptions: {
    render() {
      return h(App);
    },
  },
  handleInstance(app) {
    app.use(pinia);
  },
});

export const bootstrap = lifecycles.bootstrap;
export const mount = lifecycles.mount;
export const unmount = lifecycles.unmount;
