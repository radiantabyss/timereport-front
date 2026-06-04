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
        hidden_fields: {
            type: Array,
            required: false,
            default() {
                return [];
            }
        },
    },
    data() {
        return {
            url: '/project',
            item_name: __('Project'),
            items: false,
            total: false,
            pages: false,
            loading: true,
        }
    },
    methods: {
        async mount() {
            this.loading = true;

            let params = {
                ...this.params,
                is_active: this.params.is_active === undefined ? 1 : this.params.is_active,
            };
            let data = await Request.get(this.url, params);

            this.items = data.items;
            this.total = data.total;
            this.pages = data.pages;
            this.loading = false;
        },

        async deleteItem(id) {
            await Confirm({
                question: `Are you sure you want to delete this ${this.item_name}?`,
            });

            await Request.get(`/project/delete/${id}`);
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
                        <th style="width: 40px;"><t>ID</t></th>
                        <th-sort field="name"><t>Name</t></th-sort>
                        <th-sort field="rate"><t>Rate</t></th-sort>
                        <th v-if="!hidden_fields.includes('client')"><t>Client</t></th>
                        <th><t>Is Active</t></th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="item in items" :key="item.id">
                        <td>
                            <miniburger>
                                <router-link :to="`/project/edit/${item.id}`">
                                    <sprite id="edit" /> <t>Edit</t>
                                </router-link>
                                <a @click="deleteItem(item.id)" class="color-red">
                                    <sprite id="trash" /> <t>Delete</t>
                                </a>
                            </miniburger>
                        </td>
                        <td>{{ item.id }}</td>
                        <td>{{ item.name }}</td>
                        <td>
                            {{ item.rate }}{{ Settings.currencies[item.currency] }}/h
                            <div class="font-12 mt-2 color-grey" v-if="item.tax_percent">
                                {{ (item.rate * (1 - item.tax_percent/100)).toFixed(2).replace('.00', '')  }}{{ Settings.currencies[item.currency] }}/h
                                after tax
                            </div>
                        </td>
                        <td v-if="!hidden_fields.includes('client')">
                            <router-link :to="`/client/single/${item.client.id}`">{{ item.client.name }}</router-link>
                        </td>
                        <td :title="!item.client.is_active ? 'Client is inactive' : ''">
                            <toggle :modelValue="item.is_active" :disabled="!item.client.is_active" @update:modelValue="patch(item.id, $event)" />
                        </td>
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
