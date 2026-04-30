import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { UserService } from '../core/services/user.service';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const userService = inject(UserService);
  const isLoggedIn = userService.isLoggedInSubject.getValue();
  if (!isLoggedIn) {
    router.navigate(['/login-page']);
    return false;
  }
  return true;
};
