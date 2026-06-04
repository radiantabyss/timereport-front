<script>
export default {
    name: 'ImportModal',
    data() {
        return {
            name: 'import',
            fields: {},
        }
    },
    methods: {
        async submit(e) {
            let fields = {
                _event: e,
                ...this.fields,
            };

            await Request.upload('/statement/import', fields, true);
            Alert.show(__('Statements imported!'));
            Modal.hide(this.name);

            this.fields = {};

            this.$router.push({
                path: this.$route.path,
                query: {
                    ...this.$route.query,
                    r: Math.ceil(Math.random() * 10000),
                },
            });
        },
    },
}
</script>

<template>
<modal :name="name">
    <div class="subtitle text-center"><t>Import Statements</t></div>
    <form ref="form">
        <div class="row">
            <label><t>Import XLS, XLSX or CSV file</t></label>
            <file v-model="fields.file" />
        </div>

        <div class="row row--submit">
            <button type="submit" @click.prevent="submit" class="btn btn--medium"><t>Save</t></button>
            <a @click="Modal.hide(name)"><sprite id="cancel" /> <t>Cancel</t></a>
        </div>
    </form>
</modal>
</template>
