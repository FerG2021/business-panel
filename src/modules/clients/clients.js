import { bindCrudRealtime, unbindCrudRealtime } from '@/services/realtimeDispatcher';
import { useClientsStore } from './store/clients.store';
import { clientsLogic } from './clientsLogic';

let logicInitialized = false;

export default {
    key: 'clients',
    useStore: useClientsStore,
    subscribe(channel) {
        bindCrudRealtime(channel, 'clients', useClientsStore);

        if (!logicInitialized && typeof clientsLogic.init === 'function') {
            clientsLogic.init();
            logicInitialized = true;
        }
    },
    unsubscribe(channel) {
        unbindCrudRealtime(channel, 'clients');
    }
};
