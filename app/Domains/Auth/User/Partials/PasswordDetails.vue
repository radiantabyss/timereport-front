<script>
export default {
    name: 'PasswordDetails',
    data() {
        return {
            current_password: '',
            password: '',
        }
    },
    methods: {
        async submit(e) {
            let fields = {
                _event: e,
                current_password: this.current_password,
                password: this.password,
            };

            await Request.post(`/auth/user/patch`, fields, true);
            Alert.show(__('Changes saved!'), 'success');
        },
    },
}
</script>

<template>
<form class="panel col-50">
    <div class="subtitle"><t>Change Password</t></div>

    <div class="row">
        <label><t>Current Password</t></label>
        <password v-model="current_password" />
    </div>
    <div class="row">
        <label><t>New Password</t></label>
        <password v-model="password" />
    </div>
    <div class="row row--submit">
        <button type="submit" @click.prevent="submit" class="btn btn--medium"><t>Change Password</t></button>
    </div>
</form>
</template>
