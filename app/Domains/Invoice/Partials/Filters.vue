<script>
export default {
    name: 'Filters',
    props: {
        hidden_fields: {
            type: Array,
            required: false,
            default() {
                return [];
            }
        },
    },
    mixins: [Mixins.Filters],
    data() {
        return {
            fields: {
                status: '',
            },
        }
    },
}
</script>

<template>
<div class="rows rows--filters">
    <div class="flex gap-10 clear-filters">
        <a @click="clear" class="btn btn--small btn--outline"><t>Clear Filters</t></a>
        <a @click="exportResults" class="btn btn--small btn--outline"><sprite id="csv" /> <t>Export</t></a>
    </div>

    <div class="row">
        <label><t>Window</t></label>
        <windowpicker v-model="fields.window" :options="alternative_windows()" />
    </div>

    <div class="row" v-if="!hidden_fields.includes('client') && Gate.allows('type', 'user')">
        <label><t>Client</t></label>
        <autocomplete domain="client"
            :autosearch="true"
            :autosearch_params="{ is_active: 1 }"
            v-model="fields.client_id"
        />
    </div>

    <div class="row">
        <label><t>Number</t></label>
        <clearable v-model="fields.number" />
    </div>

    <div class="row">
        <label><t>Status</t></label>
        <select class="input" v-model="fields.status" @change="submit">
            <option value=""><t>All</t></option>
            <option value="not_paid"><t>Not Paid</t></option>
            <option value="paid"><t>Paid</t></option>
            <option value="unpayable"><t>Unpayable</t></option>
        </select>
    </div>
</div>
</template>
