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
    <a @click="clear" class="btn btn--small btn--outline clear-filters"><t>Clear Filters</t></a>

    <div class="row">
        <label><t>Window</t></label>
        <windowpicker v-model="fields.window" :options="alternative_windows()" />
    </div>
    <div class="row">
        <label><t>Source</t></label>
        <clearable v-model="fields.source" />
    </div>
    <div class="row">
        <label><t>From</t></label>
        <clearable v-model="fields.from" />
    </div>
    <div class="row">
        <label><t>To</t></label>
        <clearable v-model="fields.to" />
    </div>
</div>
</template>
