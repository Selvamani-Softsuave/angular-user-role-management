import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserHttpService } from '../../core/service/user-http-service';

@Component({
  selector: 'app-sign-in',
  standalone: false,
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.css',
})
export class SignIn {
  data: string = "Hello from login component";
  userInput: string = "";
  setItem(value: string) {
    this.userInput = value;
  }

  constructor( private router: Router, private userHttpService: UserHttpService){}

  loginForm = new FormGroup({
    emailId : new FormControl('', [Validators.required,]),
    password : new FormControl('', [Validators.required])
  });

  onSubmit() {
    const request = this.loginForm.value;
    console.log(request);
    const emailId = request.emailId ?? '';
    const password = request.password ?? '';
    this.userHttpService.signIn(emailId, password).subscribe({
      next: (res) =>{
        this.router.navigateByUrl("/dashboard");
      },
      error:  (error: Error) =>{
        console.log(error);
        alert(error.message);
      }
    });
    
    
  }
}
