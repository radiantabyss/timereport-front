<script>
import Filters from './../Partials/Filters.vue';
import Table from './../Partials/Table.vue';

export default {
    components: { Filters, Table },
    methods: {
        async makeInvoice() {
            let fields = {
                window: this.$route.query.window,
                client_id: this.$route.query.client_id || '',
                project_id: this.$route.query.project_id || '',
            };

            await Request.post('/invoice/prefill-from-timereport', fields, true);
            this.$router.push({
                path: '/invoice/new',
                query: fields,
            });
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
            <span><t>Timereport</t></span>
        </div>
        <div>
            <gate role="admin">
                <a @click="makeInvoice" class="btn btn--auto btn--secondary btn--small mr-20">
                    <sprite id="invoice" /> <t>Make Invoice</t>
                </a>
                <router-link :to="`/timereport/new`" class="btn btn--auto btn--small">
                    <sprite id="plus" /> <t>New</t>
                </router-link>
            </gate>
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
