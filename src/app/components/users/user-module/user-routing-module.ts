import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsersList } from '../users-list/users-list';
import { EditUser } from '../edit-user/edit-user';

const routes: Routes = [
  {path: 'users/list', title: "Users List",component: UsersList},
  {path: 'users/edit-user/:id', title: 'Edit user', component: EditUser}

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }
