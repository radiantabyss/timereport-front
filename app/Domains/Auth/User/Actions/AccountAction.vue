<script>
import AccountDetails from './../Partials/AccountDetails.vue';
import PasswordDetails from './../Partials/PasswordDetails.vue';

import Members from '@/Domains/Auth/Team/Partials/Members.vue';
import Clients from '@/Domains/Auth/Team/Partials/Clients.vue';
import Company from '@/Domains/Auth/Team/Partials/Company.vue';
import CompanyMembers from '@/Domains/Auth/Team/Partials/CompanyMembers.vue';
import CompanyTax from '@/Domains/Auth/Team/Partials/CompanyTax.vue';

export default {
    components: {
        AccountDetails, PasswordDetails,
        Members, Clients, Company, CompanyMembers,
        CompanyTax
    },
}
</script>

<template>
<div v-if="Auth.user">
    <div class="crumbs">
        <router-link to="/"><sprite id="home" /></router-link>
        <sprite id="arrow-right" />
        <span><t>My Account</t></span>
    </div>

    <tabs>
        <tabs-menu>
            <a><t>Account &amp; Team</t></a>
            <a v-if="Gate.allows('role', 'admin')"><t>Company &amp; Billing</t></a>
        </tabs-menu>
        <tabs-content>
            <div class="grid">
                <AccountDetails />
                <PasswordDetails />
                <Members v-if="Gate.allows('role', 'admin')" />
                <Clients v-if="Gate.allows('role', 'admin')" />
            </div>

            <div class="grid" v-if="Gate.allows('role', 'admin')">
                <Company />
                <CompanyMembers />
                <CompanyTax />
            </div>
        </tabs-content>
    </tabs>
</div>
</template>
