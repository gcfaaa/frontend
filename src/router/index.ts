import { createRouter, createWebHistory } from 'vue-router';
import LoginView from '@/views/LoginView.vue';
import HomeView from '@/views/HomeView.vue';

const routes = [
	{ path: '/', redirect: '/login' },
	{ path: '/login', name: 'Login', component: LoginView },
	{
		path: '/home',
		name: 'Home',
		component: HomeView,
		meta: { requiresAuth: true },
	},
];

const router = createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),
	routes,
});

router.beforeEach((to) => {
	const token = localStorage.getItem('auth-token');
	if (to.meta.requiresAuth && !token) {
		return { path: '/login' };
	}
	if (to.path === '/login' && token) {
		return { path: '/home' };
	}
});

export default router;
