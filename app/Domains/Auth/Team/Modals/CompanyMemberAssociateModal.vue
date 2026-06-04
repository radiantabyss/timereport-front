<script>
export default {
    name: 'CompanyMemberAssociateModal',
    data() {
        return {
            name: 'company-member-associate',
            company_member: null,
            items: false,
            fields: {
                is_current: true,
            },
            is_form_visible: false,
        }
    },
    methods: {
        async beforeOpen(e) {
            this.is_form_visible = false;
            this.company_member = e.params.company_member;

            let data = await Request.get(`/company/member-associate`, { company_member_id: this.company_member.id });
            this.items = data.items;
        },

        async submit(e) {
            let fields = {
                _event: e,
                company_member_id: this.company_member.id,
                ...this.fields,
            };

            if ( fields.is_current == 1 ) {
                delete fields.end_date;
                delete fields.is_current;
            }

            await Request.post(`/company/member-associate/create`, fields);
            Alert.show(__('Company member associate was created!'));
            this.is_form_visible = false;

            let data = await Request.get(`/company/member-associate`, { company_member_id: this.company_member.id });
            this.items = data.items;

            //reset fields
            this.fields = {
                is_current: true,
            };

            this.$emit('submit');
        },

        async deleteItem(id) {
            await Confirm({
                question: `Are you sure you want to delete this associate entry?`,
            });

            await Request.get(`/company/member-associate/delete/${id}`);
            this.items = Items.delete(this.items, id);

            this.$emit('submit');
        },
    },
}
</script>

<template>
<modal :name="name" class="modal--medium modal--full-height" @before-open="beforeOpen">
    <div class="subtitle flex space-between" v-if="company_member">
        <t>{{ company_member.name }}'s Associate Status</t>
    </div>

    <a @click="is_form_visible = true" class="btn btn--small btn--auto btn--icon-nm" v-show="!is_form_visible">
        <sprite id="plus"/> <t>Add Associate Entry</t>
    </a>
    <form v-show="is_form_visible">
        <div class="row">
            <label><t>Percentage</t></label>
            <input type="text" class="input" v-model="fields.percentage" />
        </div>
        <div class="row">
            <label><t>Start Date</t></label>
            <dateinput v-model="fields.start_date" />
        </div>
        <div class="row">
            <label><t>End Date</t></label>
            <div class="flex items-center gap-5 mb-10">
                <div class="no-shrink"><t>Present</t></div>
                <toggle v-model="fields.is_current" class="no-shrink" />
                <dateinput v-model="fields.end_date" v-if="!fields.is_current" />
            </div>
        </div>
        <div class="row row--submit mti-30">
            <button type="submit" @click.prevent="submit" class="btn btn--small btn--auto"><t>Save</t></button>
            <a @click="is_form_visible = false"><sprite id="cancel" /> <t>Cancel</t></a>
        </div>
    </form>

    <div class="mt-20" v-if="items !== false">
        <template v-if="items.length">
            <table class="table">
                <thead>
                    <tr>
                        <th style="width: 40px;"></th>
                        <th><t>Percentage</t></th>
                        <th><t>Start Date</t></th>
                        <th><t>End Date</t></th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="item in items" :key="item.id">
                        <td>
                            <miniburger>
                                <a @click="deleteItem(item.id)" class="color-red">
                                    <sprite id="trash" class="icon-link-small" /> <t>Delete</t>
                                </a>
                            </miniburger>
                        </td>
                        <td>{{ item.percentage }}</td>
                        <td>{{ Str.pretty_date(item.start_date) }}</td>
                        <td>
                            <template v-if="item.end_date">
                                {{ Str.pretty_date(item.end_date) }}
                            </template>
                            <template v-else>
                                Present
                            </template>
                        </td>
                    </tr>
                </tbody>
            </table>
        </template>
        <template v-else>
            <t>This company member is not an associate.</t>
        </template>
    </div>
</modal>
</template>
