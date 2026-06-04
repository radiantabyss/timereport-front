<script>
import DashboardView from './../Partials/DashboardView.vue';
import { Draggable } from "vue3-smooth-dnd";

export default {
    components: { DashboardView, Draggable },
    data() {
        return {
            views: false,
        }
    },
    methods: {
        async mount() {
            let data = await Request.get(`/dashboard/view`, { dashboard_id: this.$route.params.id, order_by: 'position' });
            this.views = data.items;
        },

        sort(e) {
            Request.post(`/dashboard/view/sort/${this.$route.params.id}`, {
                id: this.views[e.removedIndex].id,
                id2: this.views[e.addedIndex].id,
            });
            this.views = Items.sort(this.views, e.removedIndex, e.addedIndex);
        },
    },
    mounted() {
        this.mount();
    },
}
</script>

<template>
<div v-if="views">
    <tabs>
        <tabs-menu-sortable orientation="horizontal" @drop="sort">
            <Draggable v-for="view in views" :key="`a_${view.id}`">
                <a>{{ view.name }}</a>
            </Draggable>
        </tabs-menu-sortable>
        <tabs-content>
            <DashboardView v-for="view in views"
                :key="view.id"
                :item="view"
                @change="mount"
            />
        </tabs-content>
    </tabs>
</div>
</template>
