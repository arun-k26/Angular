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

export const routes: Routes = [
    {
        path : '',
        redirectTo : 'ch3_Routing/pages/login',
        pathMatch : 'full'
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
        component: Home
    },
    {
        path : 'ch3_Routing/pages/about',
        component : About
    },
    {
        path : 'ch3_Routing/pages/contact',
        component : Contact
    },
    {
        path : 'ch3_Routing/pages/products',
        component : Products
    },
    {
        path : 'ch3_Routing/pages/product-details/:id',        // we can give anything like :id, :pr_id, :prod_id
        component : ProductDetails
    },    
    {
        path : 'ch3_Routing/pages/dashboard',
        component : Dashboard,
        children : [
            {
                path : '',
                redirectTo : 'dashboard-home',
                pathMatch : 'full'
            },
            {
                path : 'dashboard-home',
                component : DashboardHome
            },
            {
                path : 'settings',
                component : Settings
            },
            {
                path : 'profile',
                component : Profile
            },
            {
                path : 'orders',
                component : Orders
            }
        ]
    },
    {
        path : '**',
        component : PageNotFound
    }
];
