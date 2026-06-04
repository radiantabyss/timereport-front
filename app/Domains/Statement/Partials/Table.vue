<script>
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
    },
    data() {
        return {
            url: '/statement',
            item_name: __('Statement'),
            items: false,
            total: false,
            pages: false,
            totals: false,
            totals_by_member: false,
            loading: true,
            colors: {
                expense: 'red',
                tax: 'orange',
                income: 'green',
                withdrawal: 'primary',
            },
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
            this.totals_by_member = data.totals_by_member;
            this.loading = false;

            this.$emit('mount', this.items);
        },

        async deleteItem(id) {
            await Confirm({
                question: `Are you sure you want to delete this ${this.item_name}?`,
            });

            await Request.get(`/statement/delete/${id}`);
            this.items = Items.delete(this.items, id);
        },

        async patch(item, field, value, mount = true) {
            let fields = {};
            fields[field] = value;

            await Request.post(`/statement/patch/${item.id}`, fields);

            if ( mount ) {
                this.mount();
            }
        },

        async updateInvoice(item, value) {
            await Request.post(`/statement/patch/${item.id}`, {
                invoice_id: value,
            });

            if ( value ) {
                await Request.post(`/invoice/set-status/${value}`, {
                    status: 'paid',
                    total_received: item.amount,
                });
            }
            this.mount();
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
                        <th-sort field="date"><t>Date</t></th-sort>
                        <th><t>Source</t></th>
                        <th><t>Type</t></th>
                        <th><t>Amount</t></th>
                        <th><t>Description</t></th>
                        <th><t>Balance</t></th>
                        <th><t>Ignored</t></th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="item in items" :key="item.id" :data-id="item.id">
                        <td>{{ Str.pretty_date(item.date) }}</td>
                        <td>
                            {{ item.source }}
                            <div class="font-12 mt-3" v-if="item.invoice_id">
                                <router-link :to="`/invoice/single/${item.invoice_id}`" class="color-primary">
                                    {{ item.invoice.series }}{{ item.invoice.number }}
                                </router-link>
                            </div>
                        </td>
                        <td>
                            <edit-live-select :class="`color-${colors[item.type]}`"
                                :options="{
                                    expense: __('Expense'),
                                    tax: __('Tax'),
                                    income: __('Income'),
                                    withdrawal: __('Withdrawal'),
                                }"
                                v-model="item.type"
                                @submit="patch(item, 'type', $event)"
                            />

                            <template v-if="!item.is_ignored">
                                <edit-live-autocomplete v-model="item.company_member_id"
                                    :key="`edit-live-autocomplete-${item.id}-${item.company_member_id}`"
                                    :autocomplete_settings="{
                                        domain: 'company/member',
                                        autosearch: true,
                                    }"
                                    default_text="Split"
                                    class="edit-live--small"
                                    @submit="patch(item, 'company_member_id', $event)"
                                    v-if="['withdrawal', 'expense'].includes(item.type)"
                                />
                                <edit-live-autocomplete v-model="item.invoice_id"
                                    :key="`edit-live-autocomplete-${item.id}-${item.invoice_id}`"
                                    :autocomplete_settings="{
                                        domain: 'invoice',
                                        autosearch: true,
                                        autosearch_params: { status: 'not_paid' },
                                    }"
                                    default_text="Set Invoice"
                                    class="edit-live--small"
                                    @submit="updateInvoice(item, $event)"
                                    v-else-if="item.type == 'income'"
                                />
                            </template>
                        </td>
                        <td>
                            <span :class="`color-${colors[item.type]}`">{{ Str.add_commas(item.amount) }}</span>
                        </td>
                        <td v-html="Str.nl2br(item.description)"></td>
                        <td :class="item.balance < 0 ? 'color-red' : 'color-green'">{{ Str.add_commas(item.balance) }}</td><td>
                            <toggle v-model="item.is_ignored" @change="patch(item, 'is_ignored', $event)" />
                        </td>
                    </tr>

                    <tr><td colspan="99"></td></tr>
                    <tr class="nowrap">
                        <th></th>
                        <th><t>Total Income</t></th>
                        <th><t>Total Expenses</t></th>
                        <th><t>Total Withdrawn</t></th>
                        <th colspan="99"></th>
                    </tr>
                    <tr>
                        <td></td>
                        <td class="color-green">{{ Str.add_commas(totals.income || 0) }}</td>
                        <td class="color-red">{{ Str.add_commas(totals.expense || 0) }}</td>
                        <td class="color-primary">{{ Str.add_commas(totals.withdrawal || 0) }}</td>
                        <td colspan="99"></td>
                    </tr>

                    <tr><td colspan="99"></td></tr>
                    <tr><td colspan="99"><t>Grouped By Company Member</t></td></tr>
                    <tr class="nowrap">
                        <th></th>
                        <th><t>Total Income</t></th>
                        <th><t>Total Expenses</t></th>
                        <th><t>Total Withdrawn</t></th>
                        <th colspan="99"></th>
                    </tr>
                    <tr v-for="(member_totals, member) in totals_by_member" :key="member">
                        <td>{{ member }}</td>
                        <td class="color-green">{{ Str.add_commas(member_totals.income || 0) }}</td>
                        <td class="color-red">{{ Str.add_commas(member_totals.expense || 0) }}</td>
                        <td class="color-primary">{{ Str.add_commas(member_totals.withdrawal || 0) }}</td>
                        <td colspan="99"></td>
                    </tr>
                </tbody>
            </table>
            <pagination :pages="pages" :total="total" />
        </template>
        <template v-else>
            <t>No {{ item_name }} found.</t>
        </template>
    </template>
</div>
</template>
