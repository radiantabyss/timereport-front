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
                is_active: 1,
            },
        }
    },
}
</script>

<template>
<div class="rows rows--filters">
    <a @click="clear" class="btn btn--small btn--outline clear-filters"><t>Clear Filters</t></a>

    <div class="row">
        <label><t>Name</t></label>
        <clearable v-model="fields.name" />
    </div>

    <div class="row" v-if="!hidden_fields.includes('client')">
        <label><t>Client</t></label>
        <autocomplete domain="client"
            :autosearch="true"
            v-model="fields.client_id"
        />
    </div>

    <div class="row">
        <label><t>Active</t></label>
        <toggle v-model="fields.is_active" />
    </div>
</div>
</template>
