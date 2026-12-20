export default [
    {
        path: 'categories',
        name: 'categories-list',
        component: () => import('../views/Categories.vue'),
        meta: {
            moduleKey: 'categories'
        }
    }
];
