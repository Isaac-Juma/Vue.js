import { createRouter, createWebHistory } from 'vue-router';
import Landing from '../layout/Landing.vue';
import About from '../views/About.vue';
import Contact from '../views/Contact.vue';
import Services from '../views/Services.vue';


const routes = [
   { path: '/', component: Landing },      // Home route
   { path: '/about', component: About },  // About route
   { path: '/services', component: Services},
   { path: '/contact', component: Contact}
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;