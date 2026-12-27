import { CanActivateChildFn } from '@angular/router';

export const dashChildGuard: CanActivateChildFn = (childRoute, state) => {
  const isLoggedin = true;
  return isLoggedin;
};
