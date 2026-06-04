<script>
export default {
    name: 'EditCompanyMemberModal',
    data() {
        return {
            id: null,
            name: 'edit-company-member',
            fields: {},
        }
    },
    methods: {
        async beforeOpen(e) {
            this.id = e.params.id;

            let data = await Request.get(`/company/member/edit/${e.params.id}`);
            this.fields = { ...data.item };
        },

        async submit(e) {
            let fields = {
                _event: e,
                ...this.fields,
            };

            await Request.post(`/company/member/update/${this.id}`, fields);
            Alert.show(__('Company member was updated!'));
            this.$emit('submit');
            Modal.hide(this.name);
        },
    },
}
</script>

<template>
<modal :name="name" class="modal--small" @before-open="beforeOpen">
    <div class="subtitle text-center"><t>Update Company Member</t></div>
    <div class="row">
        <label>Team Member</label>
        <autocomplete url="/auth/team/search-member"
            :placeholder="__('Search Team Member')"
            :autosearch="true"
            v-model="fields.user_id"
        />
    </div>
    <div class="row">
        <label>Name</label>
        <input class="input input--full" v-model="fields.name" />
    </div>
    <div class="row">
        <label>Short Name <i>(optional)</i></label>
        <input class="input input--full" v-model="fields.short_name" />
    </div>
    <div class="row">
        <label><div>Aliases (for automatic statement detection) <i><t>separated by commas</t></i></div></label>
        <textarea class="input input--full" v-model="fields.aliases" />
    </div>
    <div class="row row--nm row--submit mti-30">
        <button type="submit" @click.prevent="submit" class="btn btn--medium"><t>Save Changes</t></button>
        <a @click="Modal.hide(name)"><sprite id="cancel" /> <t>Cancel</t></a>
    </div>
</modal>
</template>
