import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserRoutingModule } from './user-routing-module';
import { UsersList } from '../users-list/users-list';
import { UserService } from '../../../core/service/user-service';
import { EditUser } from '../edit-user/edit-user';
import {  ReactiveFormsModule } from '@angular/forms';
import { DateFormatPipe } from '../../../core/pipes/date-format-pipe';



@NgModule({
  declarations: [UsersList, EditUser, DateFormatPipe],
  imports: [
    CommonModule,
    UserRoutingModule,
    ReactiveFormsModule
  ]
})
export class UserModule { }
