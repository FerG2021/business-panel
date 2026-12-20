<script>
import { mapActions, mapState } from 'pinia';
import { useTenantStore } from '@/stores/tenant';

import DataTable from '@/components/DataTable.vue';

export default {
    name: 'CategoriesView',
    components: {
        DataTable
    },
    props: {},
    data() {
        return {};
    },
    computed: {
        ...mapState(useTenantStore, ['getModuleConfig']),
        moduleConfig() {
            return this.getModuleConfig('categories');
        },
        headers() {
            return this.moduleConfig.tableProps.headers || [];
        },
        formFields() {
            return this.moduleConfig.formFields || [];
        },
        sortedBy() {
            return this.moduleConfig.tableProps.sortedBy;
        }
    },
    methods: {}
};
</script>

<template>
    <DataTable :title="moduleConfig.title" :subtitle="moduleConfig.subtitle" />
</template>

<style scoped></style>
