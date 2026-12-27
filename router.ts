import { createRouter, START_LOCATION, type RouterHistory, type RouteRecordRaw } from 'vue-router';
import Home from './pages/Home.vue';
import Products from './pages/Products.vue';
import Fluorine from './pages/Fluorine.vue';
import About from './pages/About.vue';
import Contact from './pages/Contact.vue';
import Privacy from './pages/Privacy.vue';
import Terms from './pages/Terms.vue';
import CaptionHype from './pages/CaptionHype.vue';
import CaptionHypePrivacy from './pages/CaptionHypePrivacy.vue';
import CaptionHypeTerms from './pages/CaptionHypeTerms.vue';
import NotFound from './pages/NotFound.vue';

export const routes: RouteRecordRaw[] = [
  { path: '/', component: Home },
  { path: '/works', component: Products },
  { path: '/fluorine', component: Fluorine },
  { path: '/about', component: About },
  { path: '/contact', component: Contact },
  { path: '/privacy', component: Privacy },
  { path: '/terms', component: Terms },
  { path: '/works/caption-hype', component: CaptionHype },
  { path: '/works/caption-hype/privacy', component: CaptionHypePrivacy },
  { path: '/works/caption-hype/terms', component: CaptionHypeTerms },
  // Legacy redirects — CaptionHype now lives under /works
  { path: '/captionhype', redirect: '/works/caption-hype' },
  { path: '/captionhype/privacy', redirect: '/works/caption-hype/privacy' },
  { path: '/captionhype/terms', redirect: '/works/caption-hype/terms' },
  { path: '/:pathMatch(.*)*', component: NotFound },
];

export function createAppRouter(history: RouterHistory) {
  return createRouter({
    history,
    routes,
    // A new page starts at the top instantly: the site-wide smooth scrolling
    // would otherwise glide through it and leave the navbar in its scrolled state.
    // A link to the page already showing (the logo or "Home" on the homepage) glides.
    scrollBehavior(to, from) {
      const samePage = from !== START_LOCATION && from.path === to.path;
      const reduceMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const behavior: ScrollBehavior = samePage && !reduceMotion ? 'smooth' : 'instant';

      if (to.hash) {
        return { el: to.hash, behavior };
      }
      return { top: 0, behavior };
    },
  });
}
