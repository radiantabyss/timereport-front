<script>
import Filters from './../Partials/Filters.vue';
import Table from './../Partials/Table.vue';

export default {
    components: { Filters, Table },
}
</script>

<template>
<div>
    <div class="crumbs crumbs--with-buttons">
        <div>
            <router-link to="/"><sprite id="home" /></router-link>
            <sprite id="arrow-right" />
            <span><t>Invoices</t></span>
        </div>
        <div v-if="Gate.allows('role', 'admin')">
            <router-link to="/invoice-template" class="btn btn--auto btn--small btn--secondary mr-15">
                <sprite id="edit" /> <t>Manage Templates</t>
            </router-link>
            <router-link :to="`/invoice/new`" class="btn btn--auto btn--small">
                <sprite id="plus" /> <t>New</t>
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
</div>
</template>
