import { Component, OnInit } from '@angular/core';
import { UserHttpService } from '../../../core/service/user-http-service';
import { User } from '../../../core/model/user.model';
import { roleEnum } from '../../../core/model/user.model';
import { Router } from '@angular/router';
import { isCaptureEventType } from '@angular/core/primitives/event-dispatch';
import { DateFormatPipe } from '../../../core/pipes/date-format-pipe';

@Component({
  selector: 'app-users-list',
  standalone: false,
  templateUrl: './users-list.html',
  styleUrl: './users-list.css',
})
export class UsersList implements OnInit {

  userList: User[] = [];
  roleEnum = roleEnum;
  currentUser: User | null | undefined;
  dateFormatPipe: DateFormatPipe = new DateFormatPipe;
  constructor(private userHttpService: UserHttpService, private routes: Router) { }
  ngOnInit(): void {
    this.userHttpService.getAllUsers();
    this.userHttpService.users.subscribe({
      next: (res) => {
        this.userList = res;
      }
    });
    this.currentUser = this.userHttpService.currentUser;
  }

  logout() {
    this.userHttpService.logOut();
    this.routes.navigateByUrl('auth/signin');
  }
  toggleActive(id: string | null | undefined, user: User | undefined | null): void {
    if (user != null) {
      user.isActive = !user?.isActive;
      user.updatedOn = new Date();
      user.updatedBy = this.currentUser?.fullName;
    }
    this.userHttpService.toggleActive(id, user);
  }
  onEdit(user: User | undefined | null) {
    // this.userHttpService.currentUser;
  }
  onDelete(id: string | null | undefined) {
    this.userHttpService.deleteUser(id);
  }

}
