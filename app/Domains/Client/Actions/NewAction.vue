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

            let data = await Request.post('/client/create', fields, true);

            company_fields.client_id = data.item.id;
            if ( company_fields.name ) {
                Request.post('/company/company/create', company_fields);
            }

            this.redirect();
        },

        redirect() {
            this.$router.push(localStorage.getItem('_previous_route') || '/client');
        },
    },
    async mounted() {
        if ( this.$route.params.id ) {
            let data = await Request.get(`/client/edit/${this.$route.params.id}`);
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
    <div class="crumbs">
        <router-link to="/"><sprite id="home" /></router-link>
        <sprite id="arrow-right" />
        <router-link :to="`/client`"><t>Clients</t></router-link>
        <sprite id="arrow-right" />
        <span><t>New Client</t></span>
    </div>

    <Form @submit="submit" :item="item" @cancel="redirect" v-if="item !== false" />
</div>
</template>
