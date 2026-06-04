<script>
import Form from './../Forms/Form.vue';

export default {
    components: { Form },
    data() {
        return {
            item: false,
        }
    },
    methods: {
        async submit(fields) {
            let data = await Request.post(`/dashboard/dashboard/update/${this.$route.params.id}`, fields, true);
            window.location = `/dashboard/${data.item.id}`;
        },

        redirect() {
            this.$router.push(StorageHandler.getItem('_previous_route') || `/dashboard/${this.$route.params.id}`);
        },
    },
    async mounted() {
        let data = await Request.get(`/dashboard/dashboard/edit/${this.$route.params.id}`);
        this.item = data.item;
    },
}
</script>

<template>

<div v-if="item">
    <div class="page-title">
        <div>
            Edit Dashboard #{{ item.id }}
            <div class="crumbs">
                <router-link to="/"><sprite id="home" /></router-link>
                <sprite id="arrow-right" />
                <router-link to="/dashboard/list">Dashboards</router-link>
                <sprite id="arrow-right" />
                <span>Edit Dashboard #{{ item.id }}</span>
            </div>
        </div>
    </div>

    <Form :item="item"
		@submit="submit"
		@cancel="redirect"
		v-if="item !== false"
	/>
</div>
</template>
