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
            let data = await Request.post(`/dashboard/dashboard/create`, fields, true);
            window.location = `/dashboard/${data.item.id}`;
        },

        redirect() {
            this.$router.push(StorageHandler.getItem('_previous_route') || '/auth/user/account');
        },
    },
    async mounted() {
        if ( this.$route.params.id ) {
            let data = await Request.get(`/dashboard/dashboard/edit/${this.$route.params.id}`);
            this.item = data.item;
        }
        else {
            this.item = null;
        }
    },
}
</script>

<template>

<div>
    <div class="page-title">
        New Dashboard
    </div>

    <Form :item="item"
		@submit="submit"
		@cancel="redirect"
		v-if="item !== false"
	/>
</div>
</template>
