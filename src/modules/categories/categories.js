import { bindCrudRealtime, unbindCrudRealtime } from '@/services/realtimeDispatcher';
import { useCategoriesStore } from '@/modules/categories/store/categories.store';
import { categoriesLogic } from '@/modules/categories/categoriesLogic';

let logicInitialized = false;

export default {
    key: 'categories',
    useStore: useCategoriesStore,

    subscribe(channel) {
        if (!logicInitialized && typeof categoriesLogic.init === 'function') {
            categoriesLogic.init();
            logicInitialized = true;
        }
        bindCrudRealtime(channel, 'categories', useCategoriesStore);
    },

    unsubscribe(channel) {
        unbindCrudRealtime(channel, 'categories');
    }
};
