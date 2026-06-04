<script>
import Form from './../Forms/Form.vue';
import TimereportTable from '@/Domains/Timereport/Partials/Table.vue';

export default {
    components: { Form, TimereportTable },
    data() {
        return {
            item: false,
        }
    },
    methods: {
        async submit(fields) {
            await Request.post('/invoice/create', fields, true);
            this.redirect();
        },

        redirect() {
            this.$router.push(localStorage.getItem('_previous_route') || '/invoice');
        },
    },
    async mounted() {
        if ( this.$route.params.id ) {
            let data = await Request.get(`/invoice/edit/${this.$route.params.id}`);
            this.item = data.item;
        }
        else if ( this.$route.query.window ) {
            let fields = {
                window: this.$route.query.window,
                client_id: this.$route.query.client_id || '',
                project_id: this.$route.query.project_id || '',
            };

            let data = await Request.post('/invoice/prefill-from-timereport', fields, true);
            this.item = data.prefill;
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
        <router-link :to="`/invoice`"><t>Invoices</t></router-link>
        <sprite id="arrow-right" />
        <span><t>New Invoice</t></span>
    </div>

    <Form :item="item"
        @submit="submit"
        @cancel="$router.push(url_with_filters('/invoice'))"
        v-if="item !== false"
    />

    <div class="panel" v-if="$route.query.window">
        <div class="panel__title"><t>Timereport Entries</t></div>
        <TimereportTable :params="$route.query" />
    </div>
</div>
</template>
