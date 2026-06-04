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
            let data = await Request.get('/conversion-rate', this.params);

            this.items = data.items;
            this.total = data.total;
            this.pages = data.pages;
            this.loading = false;
        },

        copy(text, e) {
            this.$clipboard(text);
            e.target.innerHTML = '<svg class="svg-check color-green"><use xlink:href="/sprites.svg#check"></use></svg>';

            setTimeout(() => {
                e.target.innerHTML = '<svg class="svg-clipboard"><use xlink:href="/sprites.svg#clipboard"></use></svg>';
            }, 2000);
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
                        <th><t>Source</t></th>
                        <th><t>From</t></th>
                        <th><t>To</t></th>
                        <th><t>Rate</t></th>
                        <th-sort field="date"><t>Date</t></th-sort>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="item in items" :key="item.id">
                        <td>{{ item.source }}</td>
                        <td>{{ item.from }}</td>
                        <td>{{ item.to }}</td>
                        <td>
                            {{ item.rate }}
                            <a @click="copy(item.rate, $event)" class="icon-link-small relative" style="top: 2px;">
                                <sprite id="clipboard" />
                            </a>
                        </td>
                        <td>{{ Str.pretty_date(item.date) }}</td>
                    </tr>
                </tbody>
            </table>
            <pagination :pages="pages" :total="total" />
        </template>
        <template v-else>
            <t>No ConversionRate found.</t>
        </template>
    </template>
</div>
</template>
