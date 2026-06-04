<script>
export default {
    name: 'AggregationPanel',
    props: {
        item: {
            type: Object,
            required: true,
        }
    },
    data() {
        return {
            data: false,
            loading: true,
            rows: [],
        }
    },
    computed: {
        aggregation_name() {
            let aggregation_name = '';
            for ( let aggregation of this.item.settings.aggregations ) {
                if ( aggregation.type == 'column' ) {
                    aggregation_name += Str.ucwords(aggregation.column.replace(/_id$/, '')) + '/';
                }
                else {
                    aggregation_name += Str.ucwords(aggregation.type) + '/';
                }
            }

            return aggregation_name.replace(/\/$/, '');
        },

        metrics() {
            let columns = [];

            for ( let aggregation of this.item.settings.aggregations ) {
                if ( aggregation.type == 'column' ) {
                    columns.push(Str.ucwords(aggregation.column.replace(/_id$/, '')));
                }
                else {
                    columns.push(Str.ucwords(aggregation.type));
                }
            }

            return columns;
        },
    },
    methods: {
        async mount() {
            this.loading = true;
            this.data = await Request.get(`/dashboard/panel/aggregation/${this.item.id}`);
            this.computeRows(this.data);
            this.loading = false;
        },

        computeRows(data, step = 0) {
            for ( let key in data ) {
                if ( step < this.item.settings.aggregations.length - 1 ) {
                    this.rows.push({
                        values: [key],
                        step,
                        colspan: this.item.settings.aggregations.length + 1,
                    });
                    this.computeRows(data[key], step + 1);
                }
                else {
                    let values = [key];
                    for ( let metric of this.item.settings.metrics ) {
                        values.push(data[key][metric]);
                    }
                    this.rows.push({
                        values,
                        step,
                        colspan: 0,
                    });
                }
            }
        },
    },
    mounted() {
        this.mount();
    },
}
</script>

<template>
<div>
    <div class="loading-overlay" v-if="loading"><sprite id="request-spinner" /></div>
    <table class="table" v-if="data && !loading">
        <thead>
            <tr>
                <th>{{ aggregation_name }}</th>
                <th v-for="metric in item.settings.metrics" :key="metric">{{ Str.ucwords(metric) }}</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="(row, i) in rows" :key="i">
                <td v-for="value in row.values" :key="value"
                    :colspan="row.colspan"
                    :class="row.step ? `pl-${(row.step + 1)* 10}` : 'text-bold'"
                >
                    {{ value }}
                </td>
            </tr>
        </tbody>
    </table>
</div>
</template>
