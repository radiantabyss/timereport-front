<script>
import SetInvoiceModal from './../Modals/SetInvoiceModal';

export default {
    name: 'Table',
    props: {
        params: {
            type: Object,
            required: false,
            default() {
                return {};
            }
        },
        hidden_fields: {
            type: Array,
            required: false,
            default() {
                return [];
            }
        },
        hide_pagination: {
            type: Boolean,
            required: false,
            default: false,
        },
    },
    components: { SetInvoiceModal },
    mixins: [Mixins.SelectAll],
    data() {
        return {
            url: '/timereport',
            items: false,
            total: false,
            pages: false,
            totals: false,
            loading: true,
        }
    },
    methods: {
        async mount() {
            this.loading = true;
            let data = await Request.get(this.url, this.params);

            this.items = data.items;
            this.total = data.total;
            this.pages = data.pages;
            this.totals = data.totals;
            this.loading = false;
        },

        async deleteItem(id) {
            await Confirm({
                question: __(`Are you sure you want to delete this entry?`),
            });

            await Request.get(`/timereport/delete/${id}`);
            this.items = Items.delete(this.items, id);
        },

        async setInvoice() {
            if ( !this.selected.length ) {
                Alert.show(__('Selected at least 1 entry.'), 'error');
                return;
            }

            Modal.show('set-invoice', { ids: this.selected });
        },
    },
    mounted() {
        this.mount();
    },
    watch: {
        params() {
            this.mount();
            this.selected = [];
            this.select_all = false;
        }
    }
}
</script>

<template>
<div class="table-wrapper">
    <div class="loading-overlay" v-if="loading"><sprite id="request-spinner" /></div>

    <template v-if="items !== false">
        <template v-if="items.length">
            <pagination :pages="pages" :total="total" v-if="!hide_pagination" />
            <table class="table">
                <thead>
                    <tr>
                        <th style="width: 20px;" v-if="Gate.allows('role', 'admin')">
                            <label class="checkbox checkbox--small">
                                <input type="checkbox" v-model="select_all" @change="selectAll" />
                                <span></span>
                            </label>
                        </th>
                        <th style="width: 40px; z-index: 3;">
                            <miniburger v-if="Gate.allows('role', 'admin')">
                                <a @click="setInvoice">
                                    <sprite id="invoice" /> <t>Set Invoice</t>
                                </a>
                            </miniburger>
                        </th>
                        <th><t>User</t></th>
                        <th v-if="Gate.allows('type', 'user')"><t>Client</t></th>
                        <th><t>Project</t></th>
                        <th-sort field="date"><t>Date</t></th-sort>
                        <th><t>Hours</t></th>
                        <th><t>Amount</t></th>
                        <th><t>Description</t></th>
                        <th v-if="!hidden_fields.includes('invoice_id')"><t>Invoiced</t></th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="item in items" :key="item.id" :data-id="item.id">
                        <td v-if="Gate.allows('role', 'admin')">
                            <label class="checkbox checkbox--small">
                                <input type="checkbox" v-model="selected" :value="item.id" @change="select" />
                                <span></span>
                            </label>
                        </td>
                        <td>
                            <miniburger v-if="Gate.allows('delete-timereport', item)">
                                <router-link :to="`/timereport/edit/${item.id}`">
                                    <sprite id="edit" /> <t>Edit</t>
                                </router-link>
                                <a @click="Modal.show('confirm-delete', {id: item.id})" class="color-red">
                                    <sprite id="trash" /> <t>Delete</t>
                                </a>
                            </miniburger>
                        </td>
                        <td>{{ item.short_name || item.name }}</td>
                        <td v-if="Gate.allows('type', 'user')">
                            <router-link :to="`/client/single/${item.client_id}`">
                                {{ item.client_name }}
                            </router-link>
                        </td>
                        <td>{{ item.project_name }}</td>
                        <td class="nowrap">{{ __(Str.pretty_date(item.date)) }}</td>
                        <td>{{ item.hours }}</td>
                        <td>{{ (item.amount ? item.amount : item.hours * item.rate).toFixed(2).replace('.00', '') }} {{ Settings.currencies[item.currency]}}</td>
                        <td>{{ item.description }}</td>
                        <td v-if="!hidden_fields.includes('invoice_id')">
                            <yes-no :value="item.invoice_id ? true : false" green /><br/>
                            <div class="font-12 mt-2" v-if="item.invoice_id">
                                <router-link :to="`/invoice/single/${item.invoice_id}`" class="color-grey">
                                    {{ item.invoice_series }}{{ item.invoice_number }}
                                </router-link>
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td colspan="5"></td>
                        <th><t>Hours</t></th>
                        <th><t>Amount</t></th>
                        <td colspan="99"></td>
                    </tr>
                    <tr v-for="(total, index) in totals" :key="index">
                        <td class="text-right" colspan="5"><b v-if="!index">Total:</b></td>
                        <td><b>{{ total.hours.toFixed(2) }}</b></td>
                        <td><b>{{ total.amount.toFixed(2) }}{{ Settings.currencies[total.currency]}}</b></td>
                        <td colspan="99"></td>
                    </tr>
                </tbody>
            </table>
            <pagination :pages="pages" :total="total" v-if="!hide_pagination" />
        </template>
        <template v-else>
            <t>No entry found.</t>
        </template>
    </template>

    <SetInvoiceModal @submit="mount" />
</div>
</template>
