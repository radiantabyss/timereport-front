<script>
export default {
    name: 'AccountDetails',
    data() {
        return {
            name: Auth.user.name,
            profile_image_path: Auth.user.meta.profile_image_path,
            dark_mode: Auth.user.meta.dark_mode,
            lang: Auth.user.meta.lang,
        }
    },
    methods: {
        async submit(e) {
            let fields = {
                _event: e,
                name: this.name,
                meta: {
                    profile_image_path: this.profile_image_path,
                    dark_mode: this.dark_mode,
                    lang: this.lang,
                }
            };

            if ( this.profile_image_path ) {
                fields.meta.profile_image_path = this.profile_image_path;
            }

            let data = await Request.post(`/auth/user/patch`, fields, true);

            //if lang has changed, refresh the page
            if ( this.lang != Auth.user.meta.lang ) {
                window.location.reload();
            }

            this.$store.commit('Auth/SET', data.item);
            Alert.show(__('Changes saved!'), 'success');
        },
    },
}
</script>

<template>
<form class="panel col-50">
    <div class="subtitle"><t>Account Details</t></div>

    <div class="row">
        <label><t>Email</t></label>
        <div class="font-16">{{ Auth.user.email }}</div>
    </div>
    <div class="row">
        <label><t>Name</t></label>
        <input type="text" class="input" v-model="name" />
    </div>
    <div class="row">
        <label><t>Profile Image</t></label>
        <image-upload v-model="profile_image_path" path="/auth/user/upload-profile-image" />
    </div>
    <div class="row">
        <label><t>Dark Mode</t></label>
        <toggle v-model="dark_mode" />
    </div>
    <div class="row">
        <label><t>Language</t></label>
        <radio-buttons class="w-auto" v-model="lang" :options="{'en': 'EN', 'ro': 'RO'}" />
    </div>
    <div class="row row--submit mti-30">
        <button type="submit" @click.prevent="submit" class="btn btn--medium"><t>Save Changes</t></button>
    </div>
</form>
</template>
