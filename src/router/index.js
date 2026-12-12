import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
  },
  {
    path: '/past',
    name: 'past',
    component: () => import('@/views/PastReadingsView.vue'),
  },
  {
    // A past day's reading, in the same layout as today's
    path: '/day/:date(\\d{4}-\\d{2}-\\d{2})',
    name: 'day',
    component: () => import('@/views/HomeView.vue'),
    props: true,
  },
  {
    path: '/privacy',
    name: 'privacy',
    component: () => import('@/views/PrivacyView.vue'),
    meta: {
      title: 'Privacy | Grace of the Day',
      description:
        'How Grace of the Day uses Google Analytics and cookies, what is collected, and how to change your choice.',
    },
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 }),
});

// A page may name its own title and description; others keep the site's own
const defaultTitle = document.title;
router.afterEach((to) => {
  document.title = to.meta.title || defaultTitle;

  let description = document.querySelector('meta[name="description"]');
  if (to.meta.description) {
    if (!description) {
      description = document.createElement('meta');
      description.name = 'description';
      document.head.appendChild(description);
    }
    description.content = to.meta.description;
  } else if (description?.dataset.route) {
    description.remove();
  }
  if (to.meta.description) description.dataset.route = 'true';
});

export default router;
