<script>
import InvoiceFilters from '@/Domains/Invoice/Partials/Filters.vue';
import InvoiceTable from '@/Domains/Invoice/Partials/Table.vue';

import ProjectFilters from '@/Domains/Project/Partials/Filters.vue';
import ProjectTable from '@/Domains/Project/Partials/Table.vue';

export default {
    components: {
        InvoiceFilters, InvoiceTable,
        ProjectFilters, ProjectTable,
    },
    data() {
        return {
            item: false,
            hidden_fields: ['client'],
        }
    },
    computed: {
        table_params() {
            return {
                ...this.$route.query,
                client_id: this.item.id
            }
        },
    },
    methods: {
        async mount() {
            let data = await Request.get(`/client/single/${this.$route.params.id}`);
            this.item = data.item;
        },
    },
    mounted() {
        this.mount();
    },
}
</script>

<template>
<div v-if="item !== false">
    <template v-if="item">
        <div class="panel single__top">
            <div>
                <div class="single__name">
                    <badge type="client" /> {{ item.name }}
                </div>

                <div class="flex flex-wrap gap-30">
                    <div>
                        <div class="heading">Company Details</div>
                        <table class="minitable" v-if="item.company">
                            <tbody>
                                <tr>
                                    <td><t>Name:</t></td>
                                    <td>{{ item.company.name }}</td>
                                </tr>
                                <tr>
                                    <td><t>Registration Number:</t></td>
                                    <td>{{ item.company.registration_number }}</td>
                                </tr>
                                <tr>
                                    <td><t>VAT Number:</t></td>
                                    <td>{{ item.company.vat_number }}</td>
                                </tr>
                                <tr>
                                    <td><t>VAT Payer:</t></td>
                                    <td><yes-no green :value="item.company.vat_payer" /></td>
                                </tr>
                                <tr>
                                    <td><t>Address:</t></td>
                                    <td>{{ item.company.address }}</td>
                                </tr>
                                <tr>
                                    <td><t>Email:</t></td>
                                    <td>{{ item.company.email }}</td>
                                </tr>
                                <tr>
                                    <td><t>Phone:</t></td>
                                    <td>{{ item.company.phone }}</td>
                                </tr>
                            </tbody>
                        </table>
                        <template v-else><t>No company details.</t></template>
                    </div>

                    <div>
                        <div class="heading">Invoicing Details</div>
                        <table class="minitable">
                            <tbody>
                                <tr>
                                    <td><t>Default Currency:</t></td>
                                    <td>{{ item.default_currency }}</td>
                                </tr>
                                <tr>
                                    <td><t>Default Invoice Template:</t></td>
                                    <td>
                                        <router-link :to="`/invoice-template/edit/${item.default_invoice_template_id}`"
                                            v-if="item.default_invoice_template"
                                        >
                                            {{ item.default_invoice_template.name }}
                                        </router-link>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <miniburger class="ml-20 outline right">
                <router-link :to="`/client/edit/${item.id}`">
                    <sprite id="edit" /> <t>Edit</t>
                </router-link>

                <a @click="deleteItem" class="color-red" v-if="Gate.allows('role', 'admin')">
                    <sprite id="trash" /> <t>Delete</t>
                </a>
            </miniburger>
        </div>

        <tabs class="tabs--with-buttons">
            <tabs-menu>
                <a><t>Invoices</t></a>
                <a><t>Projects</t></a>
            </tabs-menu>
            <tabs-buttons>
                <router-link :to="`/invoice/new?client_id=${item.id}`" class="btn btn--auto btn--small">
                    <t>New Invoice</t>
                </router-link>
                <router-link :to="`/project/new?client_id=${item.id}`" class="btn btn--auto btn--small">
                    <t>New Project</t>
                </router-link>
            </tabs-buttons>
            <tabs-content>
                <div>
                    <div class="panel">
                        <div class="panel__title"><t>Filters</t></div>
                        <InvoiceFilters :hidden_fields="hidden_fields" />
                    </div>
                    <div class="panel">
                        <InvoiceTable :params="table_params" :hidden_fields="hidden_fields" />
                    </div>
                </div>
                <div>
                    <div class="panel">
                        <div class="panel__title"><t>Filters</t></div>
                        <ProjectFilters :hidden_fields="hidden_fields" />
                    </div>
                    <div class="panel">
                        <ProjectTable :params="table_params" :hidden_fields="hidden_fields" />
                    </div>
                </div>
            </tabs-content>
        </tabs>
    </template>
    <div class="empty" v-else><t>Client</t> <t>not found.</t></div>
</div>
</template>
