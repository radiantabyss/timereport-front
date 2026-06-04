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
            await Request.post(`/supplier/update/${this.$route.params.id}`, fields, true);
            this.redirect();
        },

        redirect() {
            this.$router.push(localStorage.getItem('_previous_route') || `/supplier/single/${this.$route.params.id}`);
        },
    },
    async mounted() {
        let data = await Request.get(`/supplier/edit/${this.$route.params.id}`);
        this.item = data.item;
    },
}
</script>

<template>

<div v-if="item">
    <div class="crumbs">
        <router-link to="/"><sprite id="home" /></router-link>
        <sprite id="arrow-right" />
        <router-link to="/supplier"><t>Suppliers</t></router-link>
        <sprite id="arrow-right" />
        <span><t>Edit Supplier</t> #{{ item.id }}</span>
    </div>

    <Form :item="item"
        @submit="submit"
        @cancel="redirect"
        v-if="item !== false"
    />
</div>
</template>
