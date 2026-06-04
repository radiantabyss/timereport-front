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
                project_id: '',
                ...(this.item || {})
            },
            projects: false,
            hours: '',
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

        async getProjects() {
            if ( !this.fields.client_id ) {
                this.fields.project_id = '';
                this.projects = false;
                return;
            }

            let data = await Request.get(`/project`, {
                client_id: this.fields.client_id,
            });

            this.projects = data.items;
            this.fields.project_id = data.items.length ? data.items[0].id : '';
        },
    },
    mounted() {
        this.getProjects();

        setTimeout(() => {
            this.$refs.form.getElementsByTagName('input')[0].focus();
        }, 150);
    },
}
</script>

<template>
<form ref="form">
    <div class="panel panel--50">
        <div class="row">
            <label><t>Client</t></label>
            <autocomplete domain="client"
                :autosearch="true"
                :search_params="item ? { is_active: 1 } : {}"
                :autosearch_params="{ is_active: 1 }"
                v-model="fields.client_id"
                @update:modelValue="getProjects"
            />
        </div>
        <div class="row">
            <label><t>Project</t></label>
            <select class="input" v-model="fields.project_id">
                <option value="" v-if="!fields.client_id"><t>Select Client first</t></option>
                <template v-if="projects">
                    <option v-for="project in projects" :key="project.id" :value="project.id">
                        {{ project.name }}
                    </option>
                </template>
            </select>
        </div>
        <div class="row">
            <label><t>Date</t></label>
            <datepicker v-model="fields.date" />
        </div>
        <div class="row">
            <label><t>Hours</t></label>
            <input type="text" class="input" v-model="fields.hours" />
        </div>
        <div class="row">
            <label><t>Description</t></label>
            <textarea class="input input-textarea" v-model="fields.description"></textarea>
        </div>
    </div>

    <div class="panel panel--50">
        <div class="row row--submit">
            <button type="submit" @click.prevent="submit" class="btn btn--medium"><t>Save</t></button>
            <a @click="$emit('cancel')"><sprite id="cancel" /> <t>Cancel</t></a>
        </div>
    </div>
</form>
</template>
