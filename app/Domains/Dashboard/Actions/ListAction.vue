<script>
import Filters from './../Partials/Filters.vue';
import Table from './../Partials/Table.vue';

export default {
    components: { Filters, Table },
}
</script>

<template>
<div>
    <div class="page-title">
        <div>
            Dashboards
            <div class="crumbs">
                <router-link to="/"><sprite id="home" /></router-link>
                <sprite id="arrow-right" />
                <span>Dashboards</span>
            </div>
        </div>
        <router-link to="/dashboard" class="btn btn--auto btn--small">
            <sprite id="plus" /> New
        </router-link>
    </div>

    <div class="panel">
        <div class="panel__title">Filters</div>
        <Filters class="mb-20" />
    </div>

    <div class="panel">
        <Table :params="$route.query" />
    </div>
</div>
</template>
