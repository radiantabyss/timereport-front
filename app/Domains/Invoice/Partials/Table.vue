<script>
import SetStatusModal from './../Modals/SetStatusModal';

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
    },
    components: { SetStatusModal },
    data() {
        return {
            item_name: 'Invoice',
            items: false,
            total: false,
            pages: false,
            totals: false,
            loading: true,
            jwt_token: localStorage.getItem('jwt_token'),
        }
    },
    methods: {
        async mount() {
            this.loading = true;
            let data = await Request.get('/invoice', this.params);

            this.items = data.items;
            this.total = data.total;
            this.pages = data.pages;
            this.totals = data.totals;
            this.loading = false;
        },

        async reverseItem(id) {
            await Confirm({
                question: __(`Are you sure you want to reverse this ${this.item_name}?`),
            });

            let data = await Request.post(`/invoice/reverse/${id}`);
            this.items = Items.replace(this.items, data.item);
        },

        async deleteItem(id) {
            await Confirm({
                question: __(`Are you sure you want to delete this ${this.item_name}?`),
            });

            await Request.get(`/invoice/delete/${id}`);
            this.items = Items.delete(this.items, id);
        },

        statusUpdated(item) {
            this.items = Items.replace(this.items, item);
        },
    },
    mounted() {
        this.mount();
    },
    watch: {
        params() {
            this.mount();
        }
    }
}
</script>

<template>
<div class="table-wrapper">
    <div class="loading-overlay" v-if="loading"><sprite id="request-spinner" /></div>

    <template v-if="items !== false">
        <template v-if="items.length">
            <pagination :pages="pages" :total="total" />
            <table class="table">
                <thead>
                    <tr>
                        <th style="width: 40px;"></th>
                        <th-sort field="number" style="width: 60px;"><t>Number</t></th-sort>
                        <th-sort field="date" style="width: 160px;"><t>Date</t></th-sort>
                        <th><t>Status</t></th>
                        <th v-if="!hidden_fields.includes('client') && Gate.allows('type', 'user')"><t>Client</t></th>
                        <th><t>Total</t></th>
                        <th><t>Total with VAT</t></th>
                        <th v-if="Gate.allows('type', 'user')"><t>Total Received</t></th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="item in items" :key="item.id">
                        <td>
                            <miniburger>
                                <a :href="`${BACK_URL}/invoice/pdf/${item.id}?jwt_token=${jwt_token}`" target="_blank">
                                    <sprite id="download" /> <t>Download</t>
                                </a>
                                <a @click="Modal.show('set-status', { item })" v-if="Gate.allows('set-invoice-status', item)">
                                    <sprite id="status" /> <t>Set Status</t>
                                </a>
                                <router-link :to="`/invoice/edit/${item.id}`" v-if="Gate.allows('delete-invoice', item)">
                                    <sprite id="edit" /> <t>Edit</t>
                                </router-link>
                                <a @click="reverseItem(item.id)" class="color-red" v-if="Gate.allows('reverse-invoice', item)">
                                    <sprite id="resend" /> <t>Reverse</t>
                                </a>
                                <a @click="deleteItem(item.id)" class="color-red" v-if="Gate.allows('delete-invoice', item)">
                                    <sprite id="trash" /> <t>Delete</t>
                                </a>
                            </miniburger>
                        </td>
                        <td>
                            <router-link :to="`/invoice/single/${item.id}`">
                                {{ item.series }}{{ item.number }}
                            </router-link>
                        </td>
                        <td>
                            {{ Str.pretty_date(item.date) }}
                            <div class="font-12 mt-5">Due: {{ Str.pretty_date(item.due_date) }}</div>
                        </td>
                        <td :class="item.status == 'paid' ? 'color-green' : ''"><t>{{ Str.ucwords(item.status) }}</t></td>
                        <td v-if="!hidden_fields.includes('client') && Gate.allows('type', 'user')">
                            <router-link :to="`/client/single/${item.client.id}`" v-if="Gate.allows('role', 'admin')">{{ item.client.name }}</router-link>
                            <span v-if="Gate.denies('role', 'admin')">{{ item.client.name }}</span>
                        </td>
                        <td>{{ Str.add_commas(item.total) }} {{ Settings.currencies[item.currency] }}</td>
                        <td>{{ Str.add_commas(item.total_with_vat) }} {{ Settings.currencies[item.currency] }}</td>
                        <td v-if="Gate.allows('type', 'user')">
                            <template v-if="item.total_received">
                                {{ Str.add_commas(item.total_received) }} {{ Auth.user.company.currency }}
                            </template>
                        </td>
                    </tr>
                    <tr>
                        <td :colspan="Gate.allows('type', 'user') ? 5 : 4"></td>
                        <th><t>Total</t></th>
                        <th><t>Total with VAT</t></th>
                        <td colspan="99" v-if="Gate.allows('type', 'user')"></td>
                    </tr>
                    <tr v-for="(total, currency, index) in totals" :key="currency">
                        <td class="text-right" :colspan="Gate.allows('type', 'user') ? 5 : 4"><b v-if="!index">Total:</b></td>
                        <td><b>{{ Str.add_commas(total.without_vat) }} {{ Settings.currencies[currency] }}</b></td>
                        <td><b>{{ Str.add_commas(total.with_vat) }} {{ Settings.currencies[currency] }}</b></td>
                        <td colspan="99" v-if="Gate.allows('type', 'user')"></td>
                    </tr>
                </tbody>
            </table>
            <pagination :pages="pages" :total="total" />
        </template>
        <template v-else>
            <t>No {{ item_name }} found.</t>
        </template>
    </template>

    <SetStatusModal @submit="statusUpdated" />
</div>
</template>
