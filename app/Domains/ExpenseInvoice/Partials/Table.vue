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
            items: false,
            total: false,
            pages: false,
            loading: true,
        }
    },
    methods: {
        async mount() {
            this.loading = true;
            let data = await Request.get('/expense-invoice', this.params);

            this.items = data.items;
            this.total = data.total;
            this.pages = data.pages;
            this.loading = false;
        },

        async deleteItem(id) {
            await Confirm({
                question: __('Are you sure you want to delete this ExpenseInvoice?'),
            });

            await Request.get(`/expense-invoice/delete/${id}`);
            this.items = Items.delete(this.items, id);
        },

        view(item) {
            window.open(`${UPLOADS_URL}${item.path}`, '__blank');
        },

        async patch(item, field, value) {
            let fields = {};
            fields[field] = value;
            await Request.post(`/expense-invoice/patch/${item.id}`, fields);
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
                        <th-sort field="id" style="width: 40px;"><t>ID</t></th-sort>
                        <th-sort field="date"><t>Issue Date</t></th-sort>
                        <th-sort field="supplier"><t>Supplier Name</t></th-sort>
                        <th><t>Description</t></th>
                        <th><t>File Name</t></th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="item in items" :key="item.id">
                        <td>
                            <miniburger>
                                <a @click="deleteItem(item.id)" class="color-red">
                                    <sprite id="trash" /> <t>Delete</t>
                                </a>
                            </miniburger>
                        </td>
                        <td>{{ item.id }}</td>
                        <td class="nowrap">
                            <edit-live-datepicker v-model="item.date" @submit="patch(item, 'date', $event)" />
                        </td>
                        <td>{{ item.supplier }}</td>
                        <td>{{ item.description }}</td>
                        <td><a @click="view(item)">{{ item.name }}</a></td>
                    </tr>
                </tbody>
            </table>
            <pagination :pages="pages" :total="total" />
        </template>
        <template v-else>
            <t>No Expense Invoice found.</t>
        </template>
    </template>
</div>
</template>
