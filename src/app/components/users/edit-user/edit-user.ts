import { Component, OnInit } from '@angular/core';
import { roleEnum, User } from '../../../core/model/user.model';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { UserHttpService } from '../../../core/service/user-http-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit-user',
  standalone: false,
  templateUrl: './edit-user.html',
  styleUrls: ['./edit-user.css'], // corrected property name
})
export class EditUser implements OnInit {
  editForm!: FormGroup;
  user!: User;
  currentUser!: User | null;
  roleEnum = roleEnum;
  roleKeys :(keyof typeof roleEnum)[] = []; 
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private userService: UserHttpService,
  ) {
    this.roleKeys = Object.keys(this.roleEnum)
      .filter(k => isNaN(Number(k))) as (keyof typeof roleEnum)[];
  }

  ngOnInit(): void {
    this.currentUser = this.userService.currentUser;

    const userId = this.route.snapshot.paramMap.get('id')!;
    this.user = this.userService.currentUsers.find(u => u.id === userId)!;

    if (!this.user) {
      alert('User not found');
      this.router.navigate(['/dashboard']);
      return;
    }

    // Role-based check
    if (
      this.currentUser?.role === roleEnum.User &&
      this.user.userId !== this.currentUser.userId
    ) {
      alert('Users can only edit their own profile');
      this.router.navigate(['/dashboard']);
      return;
    }

    if (
      this.currentUser?.role === roleEnum.Manager &&
      this.user.role === roleEnum.Admin
    ) {
      alert('Managers cannot edit Admin profiles');
      this.router.navigate(['/dashboard']);
      return;
    }

    // Initialize Reactive Form
    this.editForm = this.fb.group({
      fullName: [this.user.fullName, Validators.required],
      emailId: [this.user.emailId, [Validators.required, Validators.email]],
      role: [this.user.role, Validators.required],
      isActive: [this.user.isActive]
    });
  }

  saveEdit() {

    const formValue = this.editForm.value;
  
    const updatedUser: User = {
      ...this.user,
      fullName: formValue.fullName,
      emailId: formValue.emailId,
      role: Number(formValue.role),         
      isActive: formValue.isActive === true || formValue.isActive === 'true',
      updatedOn: new Date(),
      updatedBy: this.currentUser?.fullName, 
    };
  
    this.userService.updateUser(updatedUser);
  }
  

  cancel() {
    this.router.navigate(['/users/list']);
  }
}
