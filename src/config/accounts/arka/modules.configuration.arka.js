import ClientsConfig from './modules/clients.arka.configuration.js';
import CategoriesConfig from './modules/categories.arka.configuration.js';

export default {
    enabled: ['clients', 'categories'],
    overrides: {
        clients: ClientsConfig,
        categories: CategoriesConfig
    }
};
