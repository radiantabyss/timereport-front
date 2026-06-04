<script>
export default {
    name: 'NewDashboardViewModal',
    props: {
        dashboard_id: {
            type: Number,
            required: true,
        }
    },
    data() {
        return {
            name: 'new-dashboard-view',
            fields: {
                name: '',
            },
        }
    },
    methods: {
        beforeOpen() {
            setTimeout(() => {
                this.$refs.form.getElementsByTagName('input')[0].focus();
            }, 150);
        },

        async submit(e) {
            let fields = {
                _event: e,
                ...this.fields,
                dashboard_id: this.dashboard_id,
            };
            await Request.post(`/dashboard/view/create`, fields, true);
            this.$modal.hide(this.name);
            this.$emit('submit');
        },
    },
}
</script>

<template>
<modal :name="name" classes="modal modal--small" @before-open="beforeOpen">
    <a @click="$modal.hide(name)" class="modal__close">
        <sprite id="x" class="small" />
    </a>

    <div class="modal__content">
        <form ref="form">
            <div class="row">
                <label>Name</label>
                <input type="text" class="input" v-model="fields.name" />
            </div>

            <div class="row row--submit">
                <button type="submit" @click.prevent="submit" class="btn btn--medium">Save</button>
                <a @click="$modal.hide(name)"><sprite id="cancel" /> Cancel</a>
            </div>
        </form>
    </div>
</modal>
</template>
