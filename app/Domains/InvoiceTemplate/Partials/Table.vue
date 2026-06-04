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
            url: '/invoice-template',
            item_name: __('Invoice template'),
            items: false,
            total: false,
            pages: false,
            loading: true,
            langs: {'en': 'EN', 'ro': 'RO'},
        }
    },
    methods: {
        async mount() {
            this.loading = true;
            let data = await Request.get(this.url, this.params);

            this.items = data.items;
            this.total = data.total;
            this.pages = data.pages;
            this.loading = false;
        },

        async deleteItem(id) {
            await Confirm({
                question: `Are you sure you want to delete this ${this.item_name}?`,
            });

            await Request.get(`/invoice-template/delete/${id}`);
            this.items = Items.delete(this.items, id);
        },

        patch(id, is_active) {
            Request.post(`${this.url}/patch/${id}`, { is_active });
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
                        <th><t>Name</t></th>
                        <th><t>Usage</t></th>
                        <th><t>Language</t></th>
                        <th><t>Active</t></th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="item in items" :key="item.id">
                        <td>
                            <miniburger>
                                <router-link :to="`/invoice-template/edit/${item.id}`">
                                    <sprite id="edit" /> <t>Edit</t>
                                </router-link>
                                <a @click="deleteItem(item.id)"
                                    class="color-red"
                                    :class="item.usage > 0 ? 'disabled' : ''"
                                >
                                    <sprite id="trash" /> <t>Delete</t>
                                </a>
                            </miniburger>
                        </td>
                        <td>{{ item.name }}</td>
                        <td>
                            <template v-if="!item.invoices && !item.clients">
                                <t>Not used</t>
                            </template>
                            <template v-else>
                                <router-link :to="`/invoice?template_id=${item.id}`" v-if="item.invoices">
                                    {{ item.invoices == 1 ? `1 ${__('Invoice')}` : `${item.invoices} ${__('Invoices')}` }}
                                </router-link>
                                <br v-if="item.invoices"/>
                                <router-link :to="`/client?default_invoice_template_id=${item.id}`" v-if="item.clients">
                                    {{ item.clients == 1 ? `1 ${__('Client')}` : `${item.clients} ${__('Clients')}` }}
                                </router-link>
                            </template>
                        </td>
                        <td>{{ langs[item.lang] }}</td>
                        <td><toggle :modelValue="item.is_active" @update:modelValue="patch(item.id, $event)" /></td>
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
