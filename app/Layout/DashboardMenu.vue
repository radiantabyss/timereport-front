<script>
export default {
    name: 'DashboardMenu',
    data() {
        return {
            links: [],
        }
    },
    methods: {
        async mount() {
            this.links = await this.getLinks();
        },

        async getLinks() {
            let data = await Request.get(`/dashboard/dashboard`, { order_by: 'position' });
            let links = [];

            for ( let item of data.items ) {
                links.push({
                    url: `/dashboard/${item.id}`, name: item.name, icon: 'dashboard',
                });
            }

            if ( !links.length ) {
                links.push({
                    url: `/dashboard`, name: 'Dashboard', icon: 'dashboard',
                });
            }

            links.push({
                url: '/dashboard/new',
                name: '',
                icon: 'plus-circle',
            });

            return links;
        },
    },
    mounted() {
        this.mount();

        // this.$root.$on('dashboard-delete', async () => {
        //     let url = this.links.length ? this.links[0].url : '/dashboard';
        //     this.links = await this.getDashboardLinks();
        //     this.$router.push(url);
        // });
    },
}
</script>

<template>
<div class="dashboard-menu">
    <router-link v-for="link in links" :key="link.url"
        :to="link.url"
        class="dashboard-menu__link"
        :class="link.url == $route.path ? 'active' : ''"
    >
        <sprite :id="link.icon" v-if="link.icon" /> {{ link.name }}
    </router-link>
</div>
</template>
