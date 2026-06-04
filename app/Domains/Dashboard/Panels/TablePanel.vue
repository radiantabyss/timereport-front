<script>
import PartialLoader from './../Partials/PartialLoader';

export default {
    name: 'TablePanel',
    props: {
        item: {
            type: Object,
            required: true,
        },
        table: {
            type: String,
            required: true,
        },
        totals: {
            type: String,
            required: false,
            default: '',
        },
    },
    data() {
        let totals_params = { ...this.item.filters };

        delete totals_params.page;
        delete totals_params.per_page;
        delete totals_params.order;
        delete totals_params.order_by;
        delete totals_params[''];

        return {
            totals_params,
            page: 1,
            has_items: false,
        }
    },
    computed: {
        params() {
            let params = {...this.item.filters};
            params.page = this.page;
            return params;
        },
    },
}
</script>

<template>
<div>
    <PartialLoader :partial="table"
        :params="params"
        :type="item.filters.type"
        :platform="item.filters.platform"
        :panel="item"
        :visible_columns="item.settings && item.settings.visible_columns ? item.settings.visible_columns : []"
        @has_items="has_items = $event"
        @change-page="page = $event"
    />

    <PartialLoader :partial="totals"
        :params="totals_params"
        :type="item.filters.type"
        :platform="item.filters.platform"
        v-if="totals && has_items"
    />
</div>
</template>
