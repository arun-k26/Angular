import { Routes } from '@angular/router';
import { Home } from './ch3_Routing/pages/home/home';
import { Contact } from './ch3_Routing/pages/contact/contact';
import { Products } from './ch3_Routing/pages/products/products';
import { About } from './ch3_Routing/pages/about/about';
import { Login } from './ch3_Routing/pages/login/login';
import { Register } from './ch3_Routing/pages/register/register';
import { PageNotFound } from './ch3_Routing/pages/page-not-found/page-not-found';
import { ProductDetails } from './ch3_Routing/pages/product-details/product-details';
import { Dashboard } from './ch3_Routing/pages/dashboard/dashboard';
import { DashboardHome } from './ch3_Routing/pages/dashboard/dashboard-home/dashboard-home';
import { Settings } from './ch3_Routing/pages/dashboard/settings/settings';
import { Profile } from './ch3_Routing/pages/dashboard/profile/profile';
import { Orders } from './ch3_Routing/pages/dashboard/orders/orders';
import { authGuard } from './guards/auth-guard';
import { dashboardMatchGuard } from './guards/dashboard-match-guard';
import { Signal } from './ch3_Routing/pages/signal/signal';

/* In this file without mentioning routes all are eager loading only. which means each component loads when the 
application starts. */
export const routes: Routes = [
    {
        path : '',
        redirectTo : 'ch3_Routing/pages/signal',
        pathMatch : 'full'
    },
    {
        path : 'ch3_Routing/pages/signal',
        component : Signal
    },
    {
        path : 'ch3_Routing/pages/login',
        component : Login
    },
    {
        path : 'ch3_Routing/pages/register',
        component : Register
    },
    {
        path : 'ch3_Routing/pages/home',
        // component: Home
        loadComponent: () => import('./ch3_Routing/pages/home/home').then(c => c.Home),
    },
    {
        path : 'ch3_Routing/pages/about',
        // component : About
        loadComponent: () => import('./ch3_Routing/pages/about/about').then(c => c.About),
    },
    {
        path : 'ch3_Routing/pages/contact',
        // component : Contact
        loadComponent: () => import('./ch3_Routing/pages/contact/contact').then(c => c.Contact),
    },
    // EAGER LOADING
    // {
    //     path : 'ch3_Routing/pages/products',
    //     component : Products
    // }, 
    
    /* LAZY LOADING - Instead of loading this component when the application starts, we can load it when the user
    navigates to this Products. */
    {
        path : 'ch3_Routing/pages/products',
        loadComponent: () => import ('./ch3_Routing/pages/products/products').then(component_var => component_var.Products),
    },
    {
        path : 'ch3_Routing/pages/product-details/:id',        // we can give anything like :id, :pr_id, :prod_id
        component : ProductDetails
    },    
    {
        path : 'ch3_Routing/pages/dashboard',
        // canActivate : [authGuard],
        canMatch : [dashboardMatchGuard],
        // component : Dashboard,
        // Commented due toi learning the children_component_lazy_Loading
        // children : [
        //     {
        //         path : '',
        //         redirectTo : 'dashboard-home',
        //         pathMatch : 'full'
        //     },
        //     {
        //         path : 'dashboard-home',
        //         component : DashboardHome
        //     },
        //     {
        //         path : 'settings',
        //         component : Settings
        //     },
        //     {
        //         path : 'profile',
        //         component : Profile
        //     },
        //     {
        //         path : 'orders',
        //         component : Orders
        //     }
        // ]
        loadChildren: () => import('./ch3_Routing/pages/dashboard/dashboard.routes').then (r => r.DASHBOARD_ROUTES)
    },
    {
        path : '**',
        component : PageNotFound
    }
];
