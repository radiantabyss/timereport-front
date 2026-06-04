<script>
import { Line as LineChart } from 'vue-chartjs';
import { Bar as BarChart } from 'vue-chartjs';
import { Pie as PieChart } from 'vue-chartjs';
import { Chart as ChartJS, Title, Tooltip, Legend, LineElement, BarElement, ArcElement, PointElement, CategoryScale, LinearScale, Filler } from 'chart.js';

ChartJS.register(Title, Tooltip, Legend, LineElement, BarElement, ArcElement, PointElement, CategoryScale, LinearScale, Filler);

export default {
    name: 'ChartPanel',
    props: {
        item: {
            type: Object,
            required: true,
        }
    },
    components: { LineChart, BarChart, PieChart },
    data() {
        let display_legend = true;

        if ( !this.item.settings.aggregation && this.item.settings.grouping ) {
            display_legend = false;
        }

        return {
            data: false,
            loading: true,
            options: {
                scaleShowVerticalLines: false,
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: display_legend,
                    },
                },
            },
        }
    },
    methods: {
        async mount() {
            this.loading = true;
            this.data = await Request.get(`/dashboard/panel/chart/${this.item.id}`);
            this.loading = false;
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
    <div v-if="data && !loading">
        <BarChart :chart-data="data" :chart-options="options"
            style="height: 100%"
            v-if="item.settings.type == 'bar'"
        />
        <PieChart :chart-data="data" :chart-options="options"
            style="height: 100%"
            v-else-if="item.settings.type == 'pie'"
        />
        <LineChart :chart-data="data" :chart-options="options"
            style="height: 100%"
            v-else
        />
    </div>
</div>
</template>
