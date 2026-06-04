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
            await Request.post('/timereport/create', fields, true);
            this.redirect();
        },

        redirect() {
            this.$router.push(localStorage.getItem('_previous_route') || '/timereport');
        },
    },
    async mounted() {
        if ( this.$route.params.id ) {
            let data = await Request.get(`/timereport/edit/${this.$route.params.id}`);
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
        <router-link :to="`/timereport`"><t>Timereport</t></router-link>
        <sprite id="arrow-right" />
        <span><t>Log Hours</t></span>
    </div>

    <Form :item="item" @submit="submit" @cancel="redirect" v-if="item !== false" />
</div>
</template>
