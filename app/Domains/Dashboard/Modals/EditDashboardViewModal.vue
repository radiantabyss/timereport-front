<script>
import { GridLayout, GridItem } from 'vue-grid-layout';

export default {
    name: 'EditDashboardViewModal',
    props: {
        item: {
            type: Object,
            required: true,
        },
    },
    components: { GridLayout, GridItem },
    data() {
        return {
            name: 'edit-dashboard-view',
            layout: null,
            fields: {
                name: this.item.name,
            },
        }
    },
    methods: {
        beforeOpen() {
            let layout = [];
            for ( let panel of this.item.panels ) {
                layout.push({
                    ...panel.layout,
                    id: panel.id,
                    name: panel.name,
                    display: panel.display,
                });
            }
            this.layout = layout;
            this.fields.layout = layout;

            setTimeout(() => {
                this.$refs.form.getElementsByTagName('input')[0].focus();
            }, 150);
        },

        layoutUpdated(e) {
            this.fields.layout = e;
        },

        async submit(e) {
            let fields = {
                _event: e,
                ...this.fields,
            };
            await Request.post(`/dashboard/view/update/${this.item.id}`, fields, true);
            this.$modal.hide(this.name);
            this.$emit('submit');
        },
    },
}
</script>

<template>
<modal :name="name" classes="modal modal--small2" @before-open="beforeOpen">
    <a @click="$modal.hide(name)" class="modal__close">
        <sprite id="x" class="small" />
    </a>

    <div class="modal__content">
        <form ref="form">
            <div class="row">
                <label>Name</label>
                <input type="text" class="input" v-model="fields.name" />
            </div>

            <div class="row row--grid-layout">
                <GridLayout :layout.sync="layout"
                     :col-num="10"
                     :row-height="30"
                     :is-draggable="true"
                     :is-resizable="true"
                     :vertical-compact="true"
                     :use-css-transforms="true"
                     @layout-updated="layoutUpdated"
                     v-if="layout"
                >
                    <GridItem v-for="item in layout"
                       :static="false"
                       :x="item.x"
                       :y="item.y"
                       :w="item.w"
                       :h="item.h"
                       :i="item.i"
                    >
                        <div class="vue-grid-item__name">{{ item.name }}</div>
                        <span class="vue-grid-item__span">({{ item.display }})</span>
                    </GridItem>
                </GridLayout>
            </div>

            <div class="row row--submit">
                <button type="submit" @click.prevent="submit" class="btn btn--medium">Save</button>
                <a @click="$modal.hide(name)"><sprite id="cancel" /> Cancel</a>
            </div>
        </form>
    </div>
</modal>
</template>
