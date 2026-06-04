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
            let company_fields = {...fields.company};
            delete fields.company;

            let data = await Request.post(`/client/update/${this.item.id}`, fields, true);
            company_fields.client_id = data.item.id;

            if ( company_fields.name ) {
                Request.post('/company/company/create', company_fields);
            }

            this.redirect();
        },

        redirect() {
            this.$router.push(localStorage.getItem('_previous_route') || `/client/single/${this.$route.params.id}`);
        },
    },
    async mounted() {
        let data = await Request.get(`/client/edit/${this.$route.params.id}`);
        this.item = data.item;
    },
}
</script>

<template>

<div v-if="item">
    <div class="crumbs">
        <router-link to="/"><sprite id="home" /></router-link>
        <sprite id="arrow-right" />
        <router-link to="/client"><t>Clients</t></router-link>
        <sprite id="arrow-right" />
        <span><t>Edit Client</t> #{{ item.id }}</span>
    </div>

    <Form :item="item" @submit="submit" @cancel="redirect" v-if="item !== false" />
</div>
</template>
