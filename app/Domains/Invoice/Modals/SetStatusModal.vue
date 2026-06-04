<script>
export default {
    name: 'SetStatusModal',
    data() {
        return {
            name: 'set-status',
            item: null,
            fields: {
                status: '',
            },
        }
    },
    methods: {
        beforeOpen(e) {
            this.item = e.params.item;
            this.fields.status = this.item.status;
            this.fields.total_received = '';

            if ( this.item.currency == Auth.user.company.currency ) {
                this.fields.total_received = this.item.total_with_vat;
            }
        },

        async submit(e) {
            let fields = {
                _event: e,
                ...this.fields,
            };

            fields.total_received = (fields.total_received + '').trim().replace(/ /g, '');

            let data = await Request.post(`/invoice/set-status/${this.item.id}`, fields);

            Modal.hide(this.name);
            this.$emit('submit', data.item);
            Alert.show(__('Status updated!'), 'success');
        },
    },
}
</script>

<template>
<modal :name="name" class="modal modal--small" @before-open="beforeOpen">
    <template v-if="item">
        <div class="title">Set status for {{ item.series + item.number }}</div>

        <div class="row">
            <label><t>Status</t></label>
            <select class="input" v-model="fields.status">
                <option value="not_paid"><t>Not Paid</t></option>
                <option value="paid"><t>Paid</t></option>
                <option value="unpayable"><t>Unpayable</t></option>
            </select>
        </div>

        <div class="row" v-show="fields.status == 'paid'">
            <label><t>Total Received</t></label>
            <input type="text" class="input" v-model="fields.total_received" />
        </div>

        <div class="row row--submit">
            <button type="submit" @click.prevent="submit" class="btn btn--medium"><t>Save</t></button>
            <a @click="Modal.hide(name)"><sprite id="cancel" /> <t>Cancel</t></a>
        </div>
    </template>
</modal>
</template>
