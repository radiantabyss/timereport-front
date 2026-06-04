<script>
import { defineAsyncComponent } from 'vue';

export default {
    props: {
        partial: {
            type: String,
            required: true
        }
    },
    data() {
        return {
            component: null
        };
    },
    created() {
        // this.component = defineAsyncComponent(() => import(`@/Domains/${this.partial}`));
    }
};
</script>

<template>
    <component :is="component" />
</template>
