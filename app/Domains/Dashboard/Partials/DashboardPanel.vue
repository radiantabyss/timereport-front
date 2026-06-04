<script>
import TablePanel from './../Panels/TablePanel.vue';
import ChartPanel from './../Panels/ChartPanel.vue';
import AggregationPanel from './../Panels/AggregationPanel.vue';

export default {
    name: 'DashboardPanel',
    props: {
        item: {
            type: Object,
            required: true,
        },
    },
    components: {
        TablePanel, ChartPanel, AggregationPanel,
    },
    methods: {
        edit() {
            let url;
            let filters = {
                ...this.item.filters,
                dashboard_panel_id: this.item.id,
            };

            if ( this.item.type == 'object' ) {
                url = `/social/object/${this.item.filters.type}/${this.item.filters.platform}`;

                if ( this.item.settings.visible_columns ) {
                    ReactiveStorage.setItem(`${this.item.filters.type}_table_columns`, this.item.settings.visible_columns);
                }
                else {
                    ReactiveStorage.removeItem(`${this.item.filters.type}_table_columns`);
                }

                delete filters.type;
                delete filters.platform;
            }

            this.$router.push({
                path: url,
                query: filters,
            });
        },

        async deleteItem() {
            await Confirm({
                question: __('Are you sure you want to delete this panel?'),
            });

            await Request.get(`/dashboard/panel/delete/${this.item.id}`);
            this.$emit('delete');
        },
    },
}
</script>

<template>
<div class="dashboard__panel panel"
    :style="`flex: 0 0 calc(${item.layout.w}0% - 10px);
        width: calc(${item.layout.w}0% - 10px);
        height: ${item.layout.h * 100}px; `"
>
    <div class="flex space-between font-18 mb-10">
        {{ item.name }}
        <miniburger class="right">
            <a @click="edit"><sprite id="edit" /> Edit Panel</a>
            <a @click="deleteItem" class="color-red"><sprite id="x" /> Delete Panel</a>
        </miniburger>
    </div>
    <component :is="`${Str.camel(item.type)}${Str.camel(item.display)}Panel`"
        :item="item"
        style="height: calc(100% - 34px); overflow: auto;"
    />
</div>
</template>
