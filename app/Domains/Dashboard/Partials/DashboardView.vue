<script>
import DashboardPanel from './DashboardPanel.vue';
import NewDashboardViewModal from './../Modals/NewDashboardViewModal.vue';
import EditDashboardViewModal from './../Modals/EditDashboardViewModal.vue';

export default {
    name: 'DashboardView',
    props: {
        item: {
            type: Object,
            required: true,
        },
    },
    components: { DashboardPanel, NewDashboardViewModal, EditDashboardViewModal },
    methods: {
        async deleteItem() {
            await Confirm({
                question: `Are you sure you want to delete this view?`,
            });

            await Request.get(`/dashboard/view/delete/${this.item.id}`, true);
            this.$router.push(`/dashboard/${this.item.dashboard_id}`);
        },

        async deleteDashboard() {
            await Confirm({
                question: `Are you sure you want to delete this dashboard?`,
            });

            await Request.get(`/dashboard/dashboard/delete/${this.item.dashboard_id}`, true);
            this.$root.$emit('dashboard-delete');
        },
    },
}
</script>

<template>
<div class="dashboard__view">
    <miniburger class="right">
        <a @click="$modal.show('new-dashboard-view')">
            <sprite id="plus" /> New View
        </a>
        <a @click="$modal.show('edit-dashboard-view')">
            <sprite id="edit" /> Edit View
        </a>
        <a @click="deleteItem" class="color-red">
            <sprite id="trash" /> Delete View
        </a>
        <a @click="deleteDashboard" class="color-red">
            <sprite id="dashboard" /> Delete Dashboard
        </a>
    </miniburger>

    <template v-if="item.panels && item.panels.length">
        <DashboardPanel v-for="panel in item.panels"
            :key="panel.id"
            :item="panel"
            @delete="$emit('change')"
        />
    </template>
    <div v-else>No panels added.</div>

    <NewDashboardViewModal :dashboard_id="item.dashboard_id" @submit="$emit('change')" />
    <EditDashboardViewModal :item="item" @submit="$emit('change')" />
</div>
</template>
