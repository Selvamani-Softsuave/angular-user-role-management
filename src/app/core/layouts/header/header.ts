import { Component } from '@angular/core';
import { UserHttpService } from '../../service/user-http-service';
import { Route, Router, Routes } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  constructor(private userHttpService: UserHttpService, private routes: Router) { }

  logout() {
    this.userHttpService.logOut();
    this.routes.navigateByUrl('auth/signin');
  }

}
