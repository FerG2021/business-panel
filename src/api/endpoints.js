export const ENDPOINTS = {
    AUTH: {
        LOGIN: '/auth/login'
    },
    CLIENTS: {
        LIST: '/clients',
        DETAIL: (id) => `/clients/${id}`,
        CREATE: '/clients',
        UPDATE: (id) => `/clients/${id}`
    },
    CATEGORIES: {
        LIST: '/categories',
        DETAIL: (id) => `/categories/${id}`,
        CREATE: '/categories',
        UPDATE: (id) => `/categories/${id}`
    },
    EXAMPLE: {
        LIST: '/items',
        CREATE: '/items'
    }
};
