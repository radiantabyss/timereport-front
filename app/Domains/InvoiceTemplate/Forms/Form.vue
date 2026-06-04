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
                currency: Auth.user.company ? Auth.user.company.currency : '',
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
    <div class="panel">
        <div class="row">
            <label for="text"><t>Name</t></label>
            <input type="text" class="input" v-model="fields.name" />
        </div>
        <div class="row">
            <label for="text"><t>Currency</t></label>
            <radio-buttons :options="Object.keys(Settings.currencies)" style="max-width: 400px;" v-model="fields.currency"/>
        </div>
        <div class="row">
            <label><t>Language</t></label>
            <radio-buttons class="w-auto" v-model="fields.lang" :options="{'en': 'EN', 'ro': 'RO'}" />
        </div>
        <div class="row">
            <label for="text"><t>Text</t></label>
            <tinymce v-model="fields.content" />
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
