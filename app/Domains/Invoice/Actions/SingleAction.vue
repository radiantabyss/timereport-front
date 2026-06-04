<script>
import TimereportTable from '@/Domains/Timereport/Partials/Table.vue';

export default {
    components: { TimereportTable },
    data() {
        return {
            item: false,
            jwt_token: localStorage.getItem('jwt_token'),
        }
    },
    computed: {
        lines() {
            let lines = [];
            for ( let line of this.item.lines ) {
                line.unit_price = parseFloat(line.unit_price.replace(/ /g, ''));
                line.unit_price_with_vat = line.unit_price + line.unit_price * parseFloat(this.item.vat) / 100;
                lines.push(line);
            }

            return lines;
        },
    },
    methods: {
        async mount() {
            let data = await Request.get(`/invoice/single/${this.$route.params.id}`);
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
                    <badge type="invoice" /> {{ item.series }}{{ item.number }}&nbsp;
                    <sprite id="check" class="icon-link color-green" v-if="item.status == 'paid'" />
                    <sprite id="cancel" class="icon-link color-red" v-else-if="item.status == 'unpayable'" />
                </div>

                <table class="minitable">
                    <tbody>
                        <tr>
                            <td><t>Date:</t></td>
                            <td>{{ Str.pretty_date(item.date) }}</td>
                        </tr>
                        <tr>
                            <td><t>Due Date:</t></td>
                            <td>{{ Str.pretty_date(item.due_date) }}</td>
                        </tr>
                        <tr>
                            <td><t>Total</t>:</td>
                            <td>{{ Str.add_commas(item.total) }} {{ Settings.currencies[item.currency] }}</td>
                        </tr>
                        <tr>
                            <td><t>Total with VAT</t>:</td>
                            <td>{{ Str.add_commas(item.total_with_vat) }} {{ Settings.currencies[item.currency] }}</td>
                        </tr>
                        <tr>
                            <td><t>Total Received</t>:</td>
                            <td>
                                <template v-if="item.total_received">
                                    {{ Str.add_commas(item.total_received) }} {{ Auth.user.company.currency }}
                                </template>
                            </td>
                        </tr>
                        <tr v-if="Auth.user.company && Auth.user.company.currency != item.currency">
                            <td><t>Conversion Rate</t>:</td>
                            <td>
                                1 {{ Settings.currencies[item.currency] }} = {{ item.conversion_rate }} {{ Auth.user.company.currency }}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <miniburger class="ml-20 outline right">
                <a :href="`${BACK_URL}/invoice/pdf/${item.id}?jwt_token=${jwt_token}`" target="_blank">
                    <sprite id="download" /> <t>Download</t>
                </a>
                <a @click="Modal.show('set-status', { item })" v-if="Gate.allows('set-invoice-status', item)">
                    <sprite id="status" /> <t>Set Status</t>
                </a>
                <router-link :to="`/invoice/edit/${item.id}`" v-if="Gate.allows('delete-invoice', item)">
                    <sprite id="edit" /> <t>Edit</t>
                </router-link>
                <a @click="deleteItem(item.id)" class="color-red" v-if="Gate.allows('delete-invoice', item)">
                    <sprite id="trash" /> <t>Delete</t>
                </a>
            </miniburger>
        </div>

        <div class="panel flex gap-30">
            <div>
                <div class="heading"><t>Client Details</t></div>
                <table class="minitable">
                    <tbody>
                        <tr>
                            <td><t>Name:</t></td>
                            <td>{{ item.client_company.name }}</td>
                        </tr>
                        <tr>
                            <td><t>Registration Number:</t></td>
                            <td>{{ item.client_company.registration_number }}</td>
                        </tr>
                        <tr>
                            <td><t>VAT Number:</t></td>
                            <td>{{ item.client_company.vat_number }}</td>
                        </tr>
                        <tr>
                            <td><t>Address:</t></td>
                            <td>{{ item.client_company.address }}</td>
                        </tr>
                        <tr>
                            <td><t>Email:</t></td>
                            <td>{{ item.client_company.email }}</td>
                        </tr>
                        <tr>
                            <td><t>Phone:</t></td>
                            <td>{{ item.client_company.phone }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div>
                <div class="heading"><t>Company Details</t></div>
                <table class="minitable">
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
            </div>
        </div>

        <div class="panel">
            <div class="panel__title"><t>Lines</t></div>
            <table class="table">
                <thead>
                    <tr>
                        <th><t>No.</t></th>
                        <th><t>Description</t></th>
                        <th><t>Unit</t></th>
                        <th><t>QTY.</t></th>
                        <th><t>Unit Price (excl. VAT)</t> - {{ item.currency }} -</th>
                        <th><t>Value (excl. VAT)</t> - {{ item.currency }} -</th>
                        <th><t>VAT %</t></th>
                        <th><t>VAT amount</t> - {{ item.currency }} -</th>
                        <th><t>Total amount</t> - {{ item.currency }} -</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(line, i) in lines" :key="`line-${i}`">
                        <td>{{ i + 1 }}</td>
                        <td v-html="Str.nl2br(line.description)" />
                        <td>-</td>
                        <td>{{ line.quantity }}</td>
                        <td>{{ line.unit_price }}</td>
                        <td>{{ line.unit_price }}</td>
                        <td>{{ item.vat }}</td>
                        <td>
                            {{ (line.unit_price_with_vat - line.unit_price).toFixed(2) }}
                        </td>
                        <td>{{ line.unit_price_with_vat.toFixed(2) }}</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="panel">
            <div class="panel__title"><t>Timereport entries</t></div>
            <TimereportTable :params="{ invoice_id: item.id, per_page: 999 }"
                :hidden_fields="['invoice_id']"
                :hide_pagination="true"
            />
        </div>

    </template>
    <div class="empty" v-else><t>Invoice not found.</t></div>
</div>
</template>
