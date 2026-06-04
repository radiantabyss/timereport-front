<script>
export default {
    name: 'Filters',
    mixins: [Mixins.Filters],
    data() {
        return {
            fields: {},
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
        <label><t>User</t></label>
        <autocomplete domain="company/member"
            :placeholder="__('Search User')"
            :autosearch="true"
            v-model="fields.company_member_id"
        />
    </div>
    <div class="row" v-if="Gate.allows('type', 'user')">
        <label><t>Client</t></label>
        <autocomplete domain="client"
            :autosearch="true"
            :autosearch_params="{ is_active: 1 }"
            v-model="fields.client_id"
        />
    </div>
    <div class="row">
        <label><t>Project</t></label>
        <autocomplete domain="project"
            :autosearch="true"
            :search_params="{ client_id: fields.client_id || '' }"
            v-model="fields.project_id"
        />
    </div>
    <div class="row">
        <label><t>Description</t></label>
        <input type="text" class="input" v-model="fields.description" />
    </div>
</div>

<div class="rows rows--filters">
    <gate type="user">
        <div class="row">
            <label><t>Invoiced</t></label>
            <triple-toggle v-model="fields.is_invoiced" />
        </div>

        <div class="row">
            <label><t>Group by user</t></label>
            <toggle v-model="fields.group_by_user" />
        </div>

        <div class="row">
            <label><t>Group by project</t></label>
            <toggle v-model="fields.group_by_project" />
        </div>
    </gate>
</div>
</template>
