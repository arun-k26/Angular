import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';

export const dashboardMatchGuard: CanMatchFn = (route, segments) => {
  const router = inject(Router);
  const isLoggedin = false;
  if (isLoggedin) return true;
  return router.createUrlTree(['ch3_Routing/pages/login']);
};
