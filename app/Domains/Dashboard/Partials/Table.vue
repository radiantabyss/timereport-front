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
            url: '/dashboard/dashboard',
            item_name: 'Dashboard',
            items: false,
            total: false,
            pages: false,
            max_position: false,
            min_position: false,
            loading: true,
        }
    },
    methods: {
        async mount() {
            this.loading = true;
            let data = await Request.get(this.url, {
                ...this.params,
                order_by: 'position',
            });

            this.items = data.items;
            this.total = data.total;
            this.pages = data.pages;
            this.min_position = data.min_position;
            this.max_position = data.max_position;
            this.loading = false;
        },

        async deleteItem(id) {
            await Confirm({
                question: `Are you sure you want to delete this ${this.item_name}?`,
            });

            await Request.get(`/dashboard/dashboard/delete/${id}`);
            window.location.reload();
        },

        async move(id, direction) {
            await Request.post(`/dashboard/dashboard/move/${id}`, { direction });
            window.location.reload();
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
                        <th style="width: 10px;"></th>
                        <th>Name</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="item in items" :key="item.id">
                        <td>
                            <miniburger>
                                <a @click="move(item.id, 'up')" class="move-up" v-if="min_position != item.position">
                                    <sprite id="caret-up" /> Move Up
                                </a>
                                <a @click="move(item.id, 'down')" class="move-down" v-if="max_position != item.position">
                                    <sprite id="caret-down" /> Move Down
                                </a>
                                <router-link :to="`/dashboard/edit/${item.id}`">
                                    <sprite id="edit" /> Edit
                                </router-link>
                                <a @click="deleteItem(item.id)" class="color-red" v-if="items.length > 1">
                                    <sprite id="trash" /> Delete
                                </a>
                            </miniburger>
                        </td>
                        <td>{{ item.name }}</td>
                    </tr>
                </tbody>
            </table>
            <pagination :pages="pages" :total="total" />
        </template>
        <template v-else>
            No {{ item_name | plural }} found.
        </template>
    </template>
</div>
</template>
