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
            url: '/client',
            item_name: __('Client'),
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

            await Request.get(`/client/delete/${id}`);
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
                        <th><t>Name</t></th>
                        <th><t>Active</t></th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="item in items" :key="item.id">
                        <td>
                            <miniburger>
                                <router-link :to="`/client/edit/${item.id}`">
                                    <sprite id="edit" /> <t>Edit</t>
                                </router-link>
                                <a @click="deleteItem(item.id)" class="color-red">
                                    <sprite id="trash" /> <t>Delete</t>
                                </a>
                            </miniburger>
                        </td>
                        <td><router-link :to="`/client/single/${item.id}`">{{ item.id }}</router-link></td>
                        <td><router-link :to="`/client/single/${item.id}`">{{ item.name }}</router-link></td>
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
