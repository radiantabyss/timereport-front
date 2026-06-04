<script>
export default {
    name: 'DownloadModal',
    data() {
        return {
            name: 'download',
            items: false,
        }
    },
    methods: {
        async beforeOpen() {
            let data = await Request.get('/supplier', { per_page: 999 });
            this.items = data.items;
        },
    },
}
</script>

<template>
<modal :name="name" @before-open="beforeOpen">
    <div class="subtitle text-center mb-30"><t>Download Expense Invoices from Suppliers</t></div>

    <template v-if="items !== false">
        <template v-if="items.length">
            <table class="table">
                <thead>
                    <tr>
                        <th><t>Name</t></th>
                        <th><t>Invoices URL</t></th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="item in items" :key="item.id">
                        <td>{{ item.name }}</td>
                        <td>
                            <a :href="item.invoices_url" target="_blank" class="icon-link">
                                <sprite id="goto" />
                            </a>
                        </td>
                    </tr>
                </tbody>
            </table>
        </template>
        <template v-else>
            <t>No Supplier found.</t>
        </template>
    </template>
</modal>
</template>
