import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsersList } from '../users-list/users-list';
import { EditUser } from '../edit-user/edit-user';
import { RoleGuard } from '../../../core/guards/role.guard';

const routes: Routes = [
    { path: 'users/list', title: "Users List", component: UsersList, canActivate: [RoleGuard] },
    { path: 'users/edit-user/:id', title: 'Edit user', component: EditUser, canActivate: [RoleGuard] }

];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class UserRoutingModule { }
