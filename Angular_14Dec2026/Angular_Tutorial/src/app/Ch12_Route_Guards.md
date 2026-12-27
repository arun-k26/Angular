ROUTE GUARDS : 
    Route Guards are the security checkpoints.
    For Example : 
        In our this application we have DASHBOARD page. But we don't want every user to access this page. We want
        only authorized users to be able to access this page. Like if the user is logged in they can access this page.
        But if the user is not logged in, then they should not be able to access the dashboard page.
        So to achieve this we can use ROUTE GUARDS.

    Route Guards allow us to control whether a user can navigate to the particular route or some cases leave a route.

TYPES OF ROUTE GUARDS : 
    1. CanActivate : 
        It is used to control whether a user can access or activate a particular route. We can use it protect our
        dashboard page.

        Step 1 : ng g guard guards/auth

        Step 2 : then go to auth-guard.ts file -> 
            import { CanActivateFn, Router } from '@angular/router';
            import { inject } from '@angular/core';

            export const authGuard: CanActivateFn = (route, state) => {
            const router = inject(Router);
            const isLoggedin = true;
            if (isLoggedin) return true;
            return router.createUrlTree(['/pages/login']);
            };

        Step 3: go to app.route.ts file
            {
                path : 'ch3_Routing/pages/dashboard',
                canActivate : [authGuards], 
                loadComponent: () => import('.pages/dashboard/dashboard.routes') 
            }

    
    2. CanActivateChild :
        This controls the child or nested routes. We can use it to protect our dashboard child routes.
        
        Step 1 : ng g guards guards/dash-child

        Step 2 : go to guards/dash-child-guards.ts file
            import { CanActivateChildFn } from '@angular/router';

            export const dashChildGuard: CanActivateChildFn = (childRoute, state) => {
            const isLoggedin = true;
            return isLoggedin;
            };

        Step 3 : 
            go to dashboard.route.ts file
            in the parent rotue, type canActivateChild : [dashChildGuard]

    3. CanDeactivate : 
        This route guard is used to control whether a user can leave the current route.
        For example : 
            If theu user has unsaved changes on the profile page, this guard can show the confirmation message before 
            they leave.

    4. CanMatch :
        This guard is used to control whether Angular should match or load a particular route based on specific 
        condition. So it can be useful for conditional routing or controlling access to certain lazy loaded route.



