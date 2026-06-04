import createRouter from '@radiantabyss/vue/src/Routing/Router';

export default async (app) => {
    const { Router, RouteFiles } = await createRouter();

    //load auth routes
    for ( let Route of RouteFiles.auth ) {
        Router.addRoute(Route);
    }

    //load general routes
    for ( let Route of RouteFiles.routes ) {
        Router.addRoute(Route);
    }

    if ( Auth.user ) {
		//load super admin routes
		if ( Auth.user.type == 'super_admin' ) {
			let groups = ['admin', 'owner', 'super_admin'];
			for ( let group of groups ) {
				for ( let Route of RouteFiles[group] ) {
					Router.addRoute(Route);
				}
			}
		}
		//load routes by team role
		else if ( Auth.user.type == 'user' ) {
			if ( Auth.user.team.role == 'owner' ) {
				let groups = ['admin', 'owner'];
				for ( let group of groups ) {
					for ( let Route of RouteFiles[group] ) {
						Router.addRoute(Route);
					}
				}
			}
			else {
				for ( let Route of RouteFiles[Auth.user.team.role] ) {
					Router.addRoute(Route);
				}
			}
		}
		//load client routes
		else if ( Auth.user.type == 'client' ) {
			for ( let Route of RouteFiles.client ) {
				Router.addRoute(Route);
			}
		}
    }

    window.Router = Router;
    app.use(Router);
}
