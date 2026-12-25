import { createApp } from 'vue';
import { createWebHistory } from 'vue-router';
import { createHead } from '@unhead/vue/client';
import App from './App.vue';
import { createAppRouter } from './router';
import './index.css';

// Vue/Unhead renders its own title and meta tags. Left in place, the prerendered set
// would duplicate them and pin the tab title to the first page visited.
document.head.querySelectorAll('[data-prerendered]').forEach((tag) => tag.remove());

const app = createApp(App);
const head = createHead();
const router = createAppRouter(createWebHistory());

app.use(head);
app.use(router);

app.mount('#app');
