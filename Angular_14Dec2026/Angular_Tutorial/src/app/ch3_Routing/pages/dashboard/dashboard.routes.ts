import { Routes } from "@angular/router"
import { Dashboard } from "./dashboard"
import { DashboardHome } from "./dashboard-home/dashboard-home"
import { Settings } from "./settings/settings"
import { Profile } from "./profile/profile"
import { Orders } from "./orders/orders"

export const DASHBOARD_ROUTES : Routes = [
    {
            path : '',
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
        }
]