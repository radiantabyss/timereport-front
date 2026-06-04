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
        }
    },
    data() {
        let fields = {};
        let company_fields = {};

        if ( this.item ) {
            fields = { ...this.item };
            company_fields = { ...fields.company };
            delete fields.company;
        }

        return {
            fields,
            company_fields,
        }
    },
    methods: {
        submit(e) {
            this.$emit('submit', {
                _event: e,
                ...this.fields,
                company: { ...this.company_fields }
            });
        },

        toggle(key) {
            this[key] = !this[key];
        },
    },
    mounted() {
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
            <div class="row">
                <label for="text"><t>Name</t></label>
                <input type="text" class="input" v-model="fields.name" />
            </div>
            <div class="row" v-if="item">
                <label for="text"><t>Active</t></label>
                <toggle v-model="fields.is_active" />
            </div>
            <div class="row">
                <label for="text"><t>Default Currency</t> <i><t>(optional)</t></i></label>
                <radio-buttons :options="Object.keys(Settings.currencies)" :full="true" v-model="fields.default_currency"/>
            </div>
            <div class="row">
                <label for="text"><t>Default Invoice Template</t> <i><t>(optional)</t></i></label>
                <autocomplete domain="invoice-template"
                    :autosearch="true"
                    :search_params="item ? { is_active: 1 } : {}"
                    :autosearch_params="{ is_active: 1 }"
                    v-model="fields.default_invoice_template_id"
                />
            </div>
            <div class="row">
                <label for="text"><t>Aliases</t></label>
                <input type="text" class="input" v-model="fields.aliases" />
            </div>
        </div>

        <div class="panel col-50">
            <div class="subtitle"><t>Company Details</t></div>
            <div class="grid-2 gap-15">
                <div class="row m-0">
                    <label><t>Name</t></label>
                    <input type="text" class="input" v-model="company_fields.name" />
                </div>
                <div class="row m-0">
                    <label><t>Registration Number</t></label>
                    <input type="text" class="input" v-model="company_fields.registration_number" />
                </div>
                <div class="row m-0">
                    <label><t>VAT Number</t></label>
                    <input type="text" class="input" v-model="company_fields.vat_number" />
                </div>
                <div class="row">
                    <label for="text"><t>VAT Payer</t></label>
                    <toggle v-model="company_fields.vat_payer" />
                </div>
                <div class="row m-0">
                    <label><t>Country</t></label>
                    <autocomplete domain="location/country"
                        :autosearch="true"
                        :placeholder="__('Search Country')"
                        v-model="company_fields.country_id"
                    />
                </div>
                <div class="row m-0">
                    <label><t>State</t></label>
                    <autocomplete domain="location/state"
                        :autosearch="true"
                        :search_params="{ country_id: company_fields.country_id }"
                        :placeholder="__('Search State')"
                        v-model="company_fields.state_id"
                    />
                </div>
                <div class="row m-0">
                    <label><t>City</t></label>
                    <autocomplete domain="location/city"
                        :autosearch="true"
                        :search_params="{ country_id: company_fields.country_id, state_id: company_fields.state_id }"
                        :placeholder="__('Search City')"
                        v-model="company_fields.city_id"
                    />
                </div>
                <div class="row m-0">
                    <label><t>Address</t></label>
                    <input type="text" class="input" v-model="company_fields.address" />
                </div>
                <div class="row m-0">
                    <label><t>Email</t></label>
                    <input type="text" class="input" v-model="company_fields.email" />
                </div>
                <div class="row m-0">
                    <label><t>Phone</t></label>
                    <input type="text" class="input" v-model="company_fields.phone" />
                </div>
            </div>
        </div>
    </div>

    <div class="panel w-50">
        <div class="row row--submit">
            <button type="submit" @click.prevent="submit" class="btn btn--medium"><t>Save</t></button>
            <a @click="$emit('cancel')"><sprite id="cancel" /> <t>Cancel</t></a>
        </div>
    </div>
</form>
</template>
