import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { UserHttpService } from '../service/user-http-service';
import { roleEnum } from '../model/user.model';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
    constructor(private userHttpService: UserHttpService, private router: Router) { }

    canActivate(route: ActivatedRouteSnapshot): boolean {
        const expectedRoles: roleEnum[] = route.data['roles'];
        const currentUser = this.userHttpService.currentUser;

        if (!currentUser) {
            this.router.navigate(['/auth/signin']);
            return false;
        }

        if (expectedRoles && !expectedRoles.includes(currentUser.role)) {
            alert('Access Denied: You are not authorized!');
            this.router.navigate(['/auth/signin']);
            return false;
        }

        return true;
    }
}
