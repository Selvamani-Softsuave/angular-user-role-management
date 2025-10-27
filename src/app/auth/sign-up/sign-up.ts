import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserHttpService } from '../../core/service/user-http-service';
import { User } from '../../core/model/user.model';

@Component({
  selector: 'app-sign-up',
  standalone: false,
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css',
})
export class SignUp {
  constructor( private router: Router, private userHttpService: UserHttpService){}
  ngOnInit() {
    // console.log(this.data);
  }

  signupForm = new FormGroup({
   userId: new FormControl(0),
    emailId: new FormControl('', [Validators.required]),
    fullName: new FormControl('', [Validators.required]),
    password: new FormControl('', Validators.required),
  });
  
  onSubmit() {
    const raw = this.signupForm.value;
    const admin = "./src/assets/images/admin.png";
    const manger = "./src/assets/images/manager.png";
    const userImg = "./src/assets/images/user.png";
    this.userHttpService.getNewUserId().subscribe({
      next: (newId) => {
        const user: Omit<User, 'createdBy' | 'updatedBy' | 'role' | 'isActive' | 'isLoggedIn' | 'createdOn' | 'updatedOn'> = {
          userId: newId,
          emailId: raw.emailId ?? '',
          fullName: raw.fullName ?? '',
          password: raw.password ?? '',
          id: newId.toString(),
          profilePhoto: userImg,
        };
  
        this.userHttpService.signUp(user).subscribe({
          next: (res) => {
            console.log('User created:', res);
            this.router.navigateByUrl('auth/signin');
          },
          error: (err) => console.error('Signup failed:', err)
        });
      },
      error: (err) => console.error('Failed to get new user ID:', err)
    });
  }
  
}
