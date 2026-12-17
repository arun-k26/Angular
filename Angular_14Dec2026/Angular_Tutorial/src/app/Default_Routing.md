IN app.routes.ts file :
    {
        path : '',
        component : Login
    }
    The above is not the recommended approach for the DEFAULT ROUTING. 

    In most of the application, when we login it should navigate us to some mapped default page. So to achieve
    this angular provides, 

    {
        path : '',
        redirectTo : 'ch3_Routing/pages/login',
        pathMatch : 'full'
    }

    path : ''                       ->  represents the user has visited the root of the application without 
                                        specifying any root.

    redirectTo : '/pages/login'     ->  This property tells Angular automatically redirect the user to the 
                                        specified. So, here we want to load our application on login component.

    pathMatch : 'full'              ->  This property tells Angular to redirect only when the URL is completely
                                        empty. If the URL contains any root, Angular won't perform the 
                                        redirection. Which means if  the URL is only localhost:4200/ the only
                                        it will redirect to this login Component.
                                        