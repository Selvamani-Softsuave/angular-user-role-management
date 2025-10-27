import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { SignIn } from './auth/sign-in/sign-in';
import { SignUp } from './auth/sign-up/sign-up';
import { Header } from './core/layouts/header/header';
import { Footer } from './core/layouts/footer/footer';
import { AuthModule } from './auth/auth-module/auth-module';
import { UsersList } from './components/users/users-list/users-list';
import { UserModule } from './components/users/user-module/user-module';
// import { UserCreate } from './components/users/user-create/user-create';
import { EditUser } from './components/users/edit-user/edit-user';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Dashboard } from './core/layouts/dashboard/dashboard';

@NgModule({
  declarations: [
    App,
    Header,
    Footer,
    Dashboard,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule, 
    AuthModule,
    UserModule,
    HttpClientModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
