import apiClient from '@/api/axios';

export const categoriesService = {
    async getAll() {
        const { data } = await apiClient.get('/categories');
        return data;
    },

    async create(payload) {
        const { data } = await apiClient.post('/categories', payload);
        return data;
    },

    async update(id, payload) {
        const { data } = await apiClient.put(`/categories/${id}`, payload);
        return data;
    },

    async remove(id) {
        await apiClient.delete(`/categories/${id}`);
    }
};
