<script>
import CompanyTaxModal from './../Modals/CompanyTaxModal.vue';

export default {
    name: 'CompanyTax',
    components: { CompanyTaxModal },
    data() {
        return {
            item: false,
        }
    },
    methods: {
        async mount() {
            let data = await Request.get(`/company/tax/current`);
            this.item = data.item;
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
        <t>Company Tax Details</t>
        <a @click="Modal.show('company-tax')" class="btn btn--small btn--auto btn--icon-nm">
            <t>View Details</t>
        </a>
    </div>

    <template v-if="item !== false">
        <table class="minitable" v-if="item">
            <tbody>
                <tr>
                    <td><t>Income Tax</t></td>
                    <td>{{ item.income_tax }}</td>
                </tr>
                <tr>
                    <td><t>Dividends Tax</t></td>
                    <td>{{ item.dividends_tax }}</td>
                </tr>
                <tr>
                    <td><t>VAT</t></td>
                    <td>{{ item.vat }}</td>
                </tr>
            </tbody>
        </table>
        <template v-else>
            <t>No tax details.</t>
        </template>
    </template>

    <CompanyTaxModal @submit="mount" />
</div>
</template>
