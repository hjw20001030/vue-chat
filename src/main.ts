import { createApp } from 'vue';
import App from './App.vue';
import router from './router/index';
import { createPinia } from 'pinia';
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate';
import ElementPlus from 'element-plus';
import zhCn from 'element-plus/es/locale/lang/zh-cn';
// 创建vue实例
const app = createApp(App);
const pinia = createPinia();
pinia.use(piniaPluginPersistedstate);
// 自适应基准
import 'amfe-flexible'
app.use(pinia);
app.use(router);
app.use(ElementPlus, {
  locale: zhCn,
});
app.mount('#app');
