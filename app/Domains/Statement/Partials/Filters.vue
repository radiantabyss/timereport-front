<script>
export default {
    name: 'Filters',
    mixins: [Mixins.Filters],
    data() {
        return {
            fields: {
                type: '',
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

    <div class="row">
        <label><t>Source</t></label>
        <clearable v-model="fields.source" />
    </div>

    <div class="row">
        <label><t>Type</t></label>
        <select class="input" v-model="fields.type" @change="submit">
            <option value=""><t>All</t></option>
            <option value="expense"><t>Expense</t></option>
            <option value="tax"><t>Tax</t></option>
            <option value="income"><t>Income</t></option>
            <option value="withdrawal"><t>Withdrawal</t></option>
        </select>
    </div>

    <div class="row">
        <label><t>Description</t></label>
        <clearable v-model="fields.description" />
    </div>

    <div class="row" v-if="Gate.allows('type', 'user')">
        <label><t>Company Member</t></label>
        <autocomplete domain="company/member"
            :autosearch="true"
            v-model="fields.company_member_id"
        />
    </div>
</div>
</template>
