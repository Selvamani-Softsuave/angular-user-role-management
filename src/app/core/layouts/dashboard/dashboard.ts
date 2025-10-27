import { Component } from '@angular/core';
import { UserHttpService } from '../../service/user-http-service';
import { roleEnum, User } from '../../model/user.model';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  currentUser: User | null = null;
  currentTime: Date = new Date();
  // roleEnum: roleEnum;
  constructor(private userService: UserHttpService) {}

  ngOnInit(): void {
    // Load current user (from service or localStorage)
    this.currentUser = this.userService.currentUser ||
      JSON.parse(localStorage.getItem('currentUser') || 'null');

    // Update clock every second
    setInterval(() => (this.currentTime = new Date()), 1000);
  }
}
