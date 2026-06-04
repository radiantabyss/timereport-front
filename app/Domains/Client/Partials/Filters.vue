<script>
export default {
    name: 'Filters',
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

    <div class="row">
        <label><t>Active</t></label>
        <toggle v-model="fields.is_active" />
    </div>
</div>
</template>
