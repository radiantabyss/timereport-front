<script>
export default {
    name: 'CompanyTaxModal',
    data() {
        return {
            name: 'company-tax',
            items: false,
            fields: {
                is_current: true,
            },
            is_form_visible: false,
        }
    },
    methods: {
        async beforeOpen(e) {
            this.is_form_visible = false;

            let data = await Request.get(`/company/tax`);
            this.items = data.items;
        },

        async submit(e) {
            let fields = {
                _event: e,
                ...this.fields,
            };

            if ( fields.is_current == 1 ) {
                delete fields.end_date;
                delete fields.is_current;
            }

            await Request.post(`/company/tax/create`, fields);
            Alert.show(__('Company tax was created!'));
            this.is_form_visible = false;

            let data = await Request.get(`/company/tax`);
            this.items = data.items;

            //reset fields
            this.fields = {
                is_current: true,
            };

            this.$emit('submit');
        },

        async deleteItem(id) {
            await Confirm({
                question: `Are you sure you want to delete this tax?`,
            });

            await Request.get(`/company/tax/delete/${id}`);
            this.items = Items.delete(this.items, id);

            this.$emit('submit');
        },
    },
}
</script>

<template>
<modal :name="name" class="modal--medium modal--full-height" @before-open="beforeOpen">
    <div class="subtitle flex space-between">
        <t>Company Tax</t>
    </div>

    <a @click="is_form_visible = true" class="btn btn--small btn--auto btn--icon-nm" v-show="!is_form_visible">
        <sprite id="plus"/> <t>Add Tax</t>
    </a>
    <form v-show="is_form_visible">
        <div class="grid-3 gap-16">
            <div class="row">
                <label><t>Income Tax</t></label>
                <input type="text" class="input" v-model="fields.income_tax" />
            </div>
            <div class="row">
                <label><t>Dividends Tax</t></label>
                <input type="text" class="input" v-model="fields.dividends_tax" />
            </div>
            <div class="row">
                <label><t>VAT</t></label>
                <input type="text" class="input" v-model="fields.vat" />
            </div>
        </div>
        <div class="row">
            <label><t>Start Date</t></label>
            <dateinput v-model="fields.start_date" />
        </div>
        <div class="row">
            <label><t>End Date</t></label>
            <div class="flex items-center gap-5 mb-10">
                <div class="no-shrink"><t>Present</t></div>
                <toggle v-model="fields.is_current" class="no-shrink" />
                <dateinput v-model="fields.end_date" v-if="!fields.is_current" />
            </div>
        </div>
        <div class="row row--submit mti-30">
            <button type="submit" @click.prevent="submit" class="btn btn--small btn--auto"><t>Save</t></button>
            <a @click="is_form_visible = false"><sprite id="cancel" /> <t>Cancel</t></a>
        </div>
    </form>

    <div class="mt-20" v-if="items !== false">
        <template v-if="items.length">
            <table class="table">
                <thead>
                    <tr>
                        <th style="width: 40px;"></th>
                        <th><t>Income Tax</t></th>
                        <th><t>Dividends Tax</t></th>
                        <th><t>VAT</t></th>
                        <th><t>Start Date</t></th>
                        <th><t>End Date</t></th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="item in items" :key="item.id">
                        <td>
                            <miniburger>
                                <a @click="deleteItem(item.id)" class="color-red">
                                    <sprite id="trash" class="icon-link-small" /> <t>Delete</t>
                                </a>
                            </miniburger>
                        </td>
                        <td>{{ item.income_tax }}</td>
                        <td>{{ item.dividends_tax }}</td>
                        <td>{{ item.vat }}</td>
                        <td>{{ Str.pretty_date(item.start_date) }}</td>
                        <td>
                            <template v-if="item.end_date">
                                {{ Str.pretty_date(item.end_date) }}
                            </template>
                            <template v-else>
                                Present
                            </template>
                        </td>
                    </tr>
                </tbody>
            </table>
        </template>
    </div>
</modal>
</template>
