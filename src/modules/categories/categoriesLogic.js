import { useCategoriesStore } from '@/modules/categories/store/categories.store';
import { eventBus, APP_EVENTS } from '@/services/eventBus';

export const categoriesLogic = {
    init() {
        eventBus.on('categories.created', ({ item }) => {
            eventBus.emit(APP_EVENTS.NOTIFICATION_RECEIVED, {
                message: `Nueva categoría registrada: ${item?.name || ''}`
            });
        });
    },

    async loadAll() {
        const categoriesStore = useCategoriesStore();
        return await categoriesStore.fetchAll();
    },

    async save(categoryId, payload) {
        const categoriesStore = useCategoriesStore();
        if (categoryId) {
            return await categoriesStore.updateItem(categoryId, payload);
        }
        return await categoriesStore.createItem(payload);
    },

    async remove(categoryId) {
        const categoriesStore = useCategoriesStore();
        return await categoriesStore.deleteItem(categoryId);
    }
};
