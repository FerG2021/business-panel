import { createCrudStore } from '@/stores/createCrudStore';
import { categoriesService } from '@/modules/categories/api/categories.service';
import ClientDataRecord from '@/modules/clients/clients.dataRecord';

export const useCategoriesStore = createCrudStore({
    id: 'categories',
    moduleKey: 'categories',
    service: categoriesService,
    defaultDataRecord: ClientDataRecord
});
