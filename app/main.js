import { createApp } from 'vue';

import Layout from '@/Layout/Layout.vue';
const app = createApp(Layout);

import RABootstrap from '@radiantabyss/vue/src/Bootstrap';
import Bootstrap from '@/Bootstrap';

import AuthProvider from '@/Providers/AuthProvider';
import RouteProvider from '@/Providers/RouteProvider';
import LangProvider from '@/Providers/LangProvider';

RABootstrap(app)
.then(async () => {
    await Bootstrap(app);

    await AuthProvider();
    await RouteProvider(app);
    await LangProvider(app);

    app.mount('#app');
});
