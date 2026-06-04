<script>
import Filters from './../Partials/Filters.vue';
import Table from './../Partials/Table.vue';
import ImportModal from './../Modals/ImportModal.vue';

export default {
    components: { Filters, Table, ImportModal },
    methods: {
        downloadDocuments() {
            window.open(`${BACK_URL}/accounting/download-documents?window=last_month&jwt_token=${localStorage.getItem('jwt_token')}`, '__blank');
        },
    },
}
</script>

<template>
<div>
    <div class="crumbs crumbs--with-buttons">
        <div>
            <router-link to="/"><sprite id="home" /></router-link>
            <sprite id="arrow-right" />
            <span><t>Statements</t></span>
        </div>
        <div v-if="Gate.allows('role', 'admin')">
            <a @click="downloadDocuments" class="btn btn--auto btn--small btn--secondary mr-15">
                <sprite id="download" /> <t>Download Monthly Docs</t>
            </a>
            <a @click="Modal.show('import')" class="btn btn--auto btn--small">
                <sprite id="plus" /> <t>Import</t>
            </a>
        </div>
    </div>

    <div class="panel">
        <div class="panel__title"><t>Filters</t></div>
        <Filters class="mb-20" />
    </div>

    <div class="panel">
        <Table :params="$route.query" />
    </div>

    <ImportModal />
</div>
</template>
