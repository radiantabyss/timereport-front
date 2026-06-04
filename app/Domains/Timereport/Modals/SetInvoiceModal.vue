<script>
export default {
    name: 'SetInvoiceModal',
    data() {
        return {
            name: 'set-invoice',
            fields: {},
        }
    },
    methods: {
        beforeOpen(e) {
            this.fields.ids = e.params.ids;
        },

        async submit(e) {
            let fields = {
                _event: e,
                ...this.fields,
            };

            await Request.post(`/timereport/set-invoice`, fields);

            this.fields.invoice_id = '';

            Modal.hide(this.name);
            this.$emit('submit');
            Alert.show(__('Invoice set!'), 'success');
        },
    },
}
</script>

<template>
<modal :name="name" @before-open="beforeOpen" class="modal--small-tall">
    <div class="title">Set Invoice</div>

    <div class="row">
        <label>Invoice</label>
        <autocomplete domain="invoice" v-model="fields.invoice_id" />
    </div>
    <div class="row row--submit">
        <button type="submit" @click.prevent="submit" class="btn btn--medium"><t>Save</t></button>
        <a @click="Modal.hide(name)"><sprite id="cancel" /> <t>Cancel</t></a>
    </div>
</modal>
</template>
