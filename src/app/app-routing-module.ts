import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './core/layouts/dashboard/dashboard';
import { RoleGuard } from './core/guards/role.guard';

const routes: Routes = [
  {path: '', redirectTo:'auth/signin', pathMatch:'full'},
  {path: 'dashboard', component: Dashboard, canActivate: [RoleGuard]},
  {path: 'auth', title: "Authentication",loadChildren: () => import('./auth/auth-module/auth-module').then(m => m.AuthModule)},
  {path:'users', title: "Users", loadChildren: ()=> import('./components/users/user-module/user-module').then(m=> m.UserModule)}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
