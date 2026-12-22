Loading Techniques :
    1. Eager Loading    2. Lazy Loading     3. Preloading

1. Eager Loading :
    Eager loading loads component when the application starts. It is simple and suitable for small applications.
    Example :
        { path : 'pages/home', Component : Home }

2. Lazy Loading :
    Lazy Loading loads component only when they needed or when the user navigates to the specific route. This type of
    Loading helps to improve the initial load time of the angular application.
    Example : 
        { path : 'profile', loadComponent() => import('./pages/profile/profile').then(c => c.profile) }

        {
            path : 'ch3_Routing/pages/products',
            loadComponent: () => import ('./ch3_Routing/pages/products/products').then(component_var => component_var.Products);
        }

        loadComponent:() is used to load a singleton  standalone component and this imports dynamically imports the 
        products Component file when it is needed. and this then(c => c.Profile) gets the component  from the imported
        file

3. PreLoading : 
    It is the combination of Eager and Lazy Loading. The application loads the required component initially and then
    loads lazy loaded components in the background.
    Example :
        export const appConfig : ApplicationConfig = {provideRouter(routes, withPreloading(PreloadAllModules))}; 


    It loads the initial component first and then loads the lazy load component in the background. TO enable preloading
    need to add the configration inside app.config.ts

    app.config.ts file : 
        BEFORE : 
            export const appConfig: ApplicationConfig = {
                providers: [
                    provideBrowserGlobalErrorListeners(),
                    provideRouter(routes)
                ]
            }

        AFTER : 
            export const appConfig: ApplicationConfig = {
                providers: [
                    provideBrowserGlobalErrorListeners(),
                    provideRouter(routes, withPreloadin(PreloadAllModules))
                ]
            }

    provideRouter(routes, withPreloading(PreloadAllModules)) this line tells the angular how to preload lazy loaded
    route with preloading function enables a preloading stratergy in the angular router and this PreloadAllModules 
    tells ANGULAR to preload all modules lazy loaded routes in the background after the initial application load
    is complete.

    REFER : login.html, 

    Once the application is runned, then go to developer tools to check the types of loading techniques.

    EAGER LOADING : 
        While checking in the sources using developer tools => source every component is loaded when the application 
        starts.

    In most of the applicatio nwe are using lazyloading because if the need to go to particular page only our 
    component is getting loaded. If we not, it won't get loaded. So it eliminates the slowness during the unwanted
    loading when the application starts.

    LAZY CHILDREN PROPERTY :
        This is for child node using lazy loading.

        WE can move our child rout configuration in our parent route folder instead of app.route.ts
        REfer  : app.route.ts, dashboard -> dashboard.route.ts