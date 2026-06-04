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
        return {
            fields: {
                ...(this.item || {})
            },
        }
    },
    methods: {
        submit(e) {
            this.$emit('submit', {
                _event: e,
                ...this.fields,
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
    <div class="panel w-50">
        <div class="row">
            <label><t>Client</t></label>
            <autocomplete domain="client"
                :autosearch="true"
                :search_params="item ? { is_active: 1 } : {}"
                :autosearch_params="{ is_active: 1 }"
                v-model="fields.client_id"
            />
        </div>
        <div class="row">
            <label><t>Name</t></label>
            <input type="text" class="input" v-model="fields.name" />
        </div>
        <div class="grid">
            <div class="row col-25">
                <label><t>Hourly Rate</t></label>
                <input type="text" class="input" v-model="fields.rate" />
            </div>
            <div class="row col-50">
                <label><t>Currency</t></label>
                <radio-buttons :options="Object.keys(Settings.currencies)" :full="true" v-model="fields.currency"/>
            </div>
            <div class="row col-25">
                <label><t>Additional Tax Percent</t></label>
                <input type="text" class="input" v-model="fields.tax_percent" />
            </div>
        </div>
        <div class="row" v-if="item && Object.keys(item).length">
            <label for="text"><t>Active</t></label>
            <toggle v-model="fields.is_active" />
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
