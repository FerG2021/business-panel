import dataRecordCategories from './categories.dataRecord';

export default {
    label: 'Categorias',
    icon: 'pi pi-tags',
    description: 'Administración de categorías',
    showInSidebar: true,
    title: 'Categorías',
    subtitle: 'Gestión de categorías',
    allowCreate: true,
    pageSize: 15,
    dataRecord: dataRecordCategories
};
