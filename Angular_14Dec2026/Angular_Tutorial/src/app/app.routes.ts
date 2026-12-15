import { Routes } from '@angular/router';
import { Home } from './ch3_Routing/pages/home/home';
import { Contact } from './ch3_Routing/pages/contact/contact';
import { Products } from './ch3_Routing/pages/products/products';
import { About } from './ch3_Routing/pages/about/about';

export const routes: Routes = [
    {
        path : '',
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
    }
];
