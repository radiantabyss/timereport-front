<script>
import Filters from './../Partials/Filters.vue';
import Table from './../Partials/Table.vue';
import DownloadModal from './../Modals/DownloadModal.vue';

export default {
    settings: {
        title: 'Expense Invoices / List :: Timereport'
    },
    components: { Filters, Table, DownloadModal },
}
</script>

<template>
<div>
    <div class="crumbs crumbs--with-buttons">
        <div>
            <router-link to="/"><sprite id="home" /></router-link>
            <sprite id="arrow-right" />
            <span><t>Expense Invoices</t></span>
        </div>
        <div>
            <a @click="Modal.show('download')" class="btn btn--secondary btn--auto btn--small ml-15">
                <sprite id="download" /> <t>Download from Suppliers</t>
            </a>
            <router-link to="/supplier" class="btn btn--secondary btn--auto btn--small ml-15">
                <sprite id="edit" /> <t>Manage Suppliers</t>
            </router-link>
        </div>
    </div>

    <div class="panel">
        <div class="panel__title"><t>Filters</t></div>
        <Filters class="mb-20" />
    </div>

    <div class="panel">
        <Table :params="$route.query" />
    </div>

    <DownloadModal />
</div>
</template>
