<script>
import NewCompanyMemberModal from './../Modals/NewCompanyMemberModal.vue';
import EditCompanyMemberModal from './../Modals/EditCompanyMemberModal.vue';
import CompanyMemberSalaryModal from './../Modals/CompanyMemberSalaryModal.vue';
import CompanyMemberAssociateModal from './../Modals/CompanyMemberAssociateModal.vue';

export default {
    name: 'CompanyMembers',
    components: {
        NewCompanyMemberModal, EditCompanyMemberModal,
        CompanyMemberSalaryModal, CompanyMemberAssociateModal,
    },
    data() {
        return {
            items: false,
            total: false,
            pages: false,
        }
    },
    methods: {
        async mount() {
            let data = await Request.get(`/company/member`);

            this.items = data.items;
            this.total = data.total;
            this.pages = data.pages;
        },

        async deleteItem(id) {
            await Confirm({
                question: __('Are you sure you want to delete this company member?'),
                button_text: __('Delete Company Member'),
            });

            await Request.get(`/company/member/delete/${id}`);
            this.items = Items.delete(this.items, id);
        },
    },
    mounted() {
        this.mount();
    },
}
</script>

<template>

<div class="panel col-50">
    <div class="subtitle flex space-between">
        <t>Company Members</t>
        <a @click="Modal.show('new-company-member')" class="btn btn--small btn--auto btn--icon-nm">
            <sprite id="plus"/> <t>New Member</t>
        </a>
    </div>

    <template v-if="items !== false">
        <template v-if="items.length">
            <pagination url="/company/member" :pages="pages" :total="total" />
            <table class="table">
                <thead>
                    <tr>
                        <th style="width: 40px;"></th>
                        <th><t>Name</t></th>
                        <th><t>Is Associate</t></th>
                        <th><t>Current Salary</t></th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="item in items" :key="item.id">
                        <td>
                            <miniburger>
                                <a @click="Modal.show('edit-company-member', { id: item.id })">
                                    <sprite id="edit" class="icon-link-small" /> <t>Edit</t>
                                </a>
                                <a @click="Modal.show('company-member-salary', { company_member: item })">
                                    <sprite id="withdrawal" class="icon-link-small" /> <t>Salaries</t>
                                </a>
                                <a @click="Modal.show('company-member-associate', { company_member: item })">
                                    <sprite id="team" class="icon-link-small" /> <t>Associate Status</t>
                                </a>
                                <a @click="deleteItem(item.id)" class="color-red">
                                    <sprite id="trash" class="icon-link-small" /> <t>Delete</t>
                                </a>
                            </miniburger>
                        </td>
                        <td>{{ item.name }}</td>
                        <td><yes-no :value="item.is_associate" /></td>
                        <td>
                            <template v-if="item.current_salary">
                                {{ item.current_salary }}<br/>
                                Tax: {{ item.current_salary_tax }}
                            </template>
                            <span class="color-red" v-else>None</span>
                        </td>
                    </tr>
                </tbody>
            </table>
            <pagination url="/company/member" :pages="pages" :total="total" />
        </template>
        <template v-else>
            <t>There are no company members.</t>
        </template>
    </template>

    <NewCompanyMemberModal @submit="mount" />
    <EditCompanyMemberModal @submit="mount" />
    <CompanyMemberSalaryModal @submit="mount" />
    <CompanyMemberAssociateModal @submit="mount" />
</div>
</template>
