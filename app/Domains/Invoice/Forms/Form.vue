<script>
export default {
    name: 'Form',
    props: {
        item: {
            type: Object,
            required: false,
            default: null,
        },
        redirect: {
            type: Boolean,
            required: false,
            default: true,
        },
        hidden: {
            type: Array,
            required: false,
            default() {
                return [];
            },
        },
    },
    data() {
        let due_date = new Date();
        due_date.setDate(due_date.getDate() + 15);

        return {
            fields: {
                date: Str.mysql_date(),
                due_date: Str.mysql_date(due_date),
                lines: [{
                    description: '',
                    quantity: 1,
                    unit_price: '',
                }],
                ...(this.item || {})
            },
        }
    },
    methods: {
        submit(e) {
            let fields = {
                _event: e,
                ...this.fields,
            };

            this.$emit('submit', fields);
        },

        toggle(key) {
            this[key] = !this[key];
        },

        async getConversionRate() {
            if ( !Auth.user.company || !this.fields.currency || !this.fields.conversion_rate_date || this.fields.currency == Auth.user.company.currency ) {
                return;
            }

            let data = await Request.get('/conversion-rate/get-by-date', {
                date: this.fields.conversion_rate_date,
                currency: this.fields.currency,
                source: Auth.user.team.meta.conversion_rate_source,
            });

            this.fields.conversion_rate = data.item.rate;
        },

        async changeClient() {
            let data = await Request.get(`/client/single/${this.fields.client_id}`);
            this.fields.template_id = data.item.default_invoice_template_id;
            this.fields.currency = data.item.default_currency;
            this.fields.vat = data.item.default_vat;
        },

        changeDate() {
            if ( !this.fields.date ) {
                return;
            }

            this.fields.conversion_rate_date = this.fields.date;
            this.getConversionRate();
        },
    },
    async mounted() {
        if ( !this.item || !this.item.number ) {
            let data = await Request.get(`/invoice/last-number`);

            this.fields = {
                ...this.fields,
                number: data.number,
            };

        }

        this.changeDate();

        setTimeout(() => {
            this.$refs.form.getElementsByTagName('input')[0].focus();
        }, 150);
    },
}
</script>

<template>
<form ref="form">
    <div class="grid">
        <div class="panel col-50">
            <div class="row" v-if="!hidden.includes('client_id')">
                <label><t>Client</t></label>
                <autocomplete domain="client"
                    :autosearch="true"
                    :search_params="item ? { is_active: 1 } : {}"
                    :autosearch_params="{ is_active: 1 }"
                    @select="changeClient"
                    v-model="fields.client_id"
                />
            </div>
            <div class="row">
                <label><t>Template</t></label>
                <autocomplete domain="invoice-template"
                    :autosearch="true"
                    :search_params="item ? { is_active: 1 } : {}"
                    :autosearch_params="{ is_active: 1 }"
                    v-model="fields.template_id"
                />
            </div>
            <div class="row">
                <label><t>Number</t></label>
                <input type="text" class="input" v-model="fields.number" />
            </div>
            <div class="grid-2 gap-30">
                <div class="row">
                    <label><t>Date</t></label>
                    <datepicker v-model="fields.date" @update:modelValue="changeDate" />
                </div>
                <div class="row">
                    <label><t>Due Date</t></label>
                    <datepicker v-model="fields.due_date" />
                </div>
            </div>
            <div class="row" v-if="item && item.id">
                <label><t>Status</t></label>
                <select class="input" v-model="fields.status">
                    <option value="new"><t>New</t></option>
                    <option value="paid"><t>Paid</t></option>
                </select>
            </div>
        </div>

        <div class="panel col-50">
            <div class="grid-2 gap-30">
                <div class="row">
                    <label><t>VAT</t></label>
                    <input type="text" class="input" v-model="fields.vat" />
                </div>
                <div class="row">
                    <label><t>Currency</t></label>
                    <radio-buttons :options="Object.keys(Settings.currencies)" :full="true" v-model="fields.currency"/>
                </div>
            </div>
            <div class="grid-2 gap-30" v-if="Auth.user.company && fields.currency != Auth.user.company.currency">
                <div class="row">
                    <label><t>Conversion Rate</t></label>
                    <div class="flex items-center gap-10">
                        <span class="nowrap">Date:</span>
                        <datepicker v-model="fields.conversion_rate_date" style="flex: 1 1 auto;" @update:modelValue="getConversionRate" />
                    </div>
                </div>
                <div class="row">
                    <label>&nbsp;</label>
                    <div class="flex items-center gap-10">
                        <span class="nowrap">Value:</span>
                        <input type="text" class="input" v-model="fields.conversion_rate" />
                    </div>
                </div>
            </div>
            <div class="row">
                <label><t>Lines</t></label>
                <repeatable v-model="fields.lines"
                    name="Line"
                    :inputs="{
                        description: {
                            type: 'textarea',
                            placeholder: 'Description',
                            css_class: 'col-50',
                        },
                        quantity: {
                            type: 'text',
                            placeholder: 'QTY.',
                            css_class: 'col-20',
                        },
                        unit_price: {
                            type: 'text',
                            placeholder: 'Unit Price',
                            css_class: 'col-25',
                        },
                    }"
                />
            </div>
        </div>
    </div>

    <div class="panel w-50" :class="hidden.length ? 'panel--modal-submit' : ''">
        <div class="row row--submit">
            <button type="submit" @click.prevent="submit" class="btn btn--medium"><t>Save</t></button>
            <a @click="$emit('cancel')"><sprite id="cancel" /> <t>Cancel</t></a>
        </div>
    </div>
</form>
</template>
