import { Injectable } from '@angular/core';
import { roleEnum, User } from '../model/user.model';
import { BehaviorSubject, map, Observable, of, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  // private users$ = new BehaviorSubject<User[]>([]);
  // userLists$ = this.users$.asObservable();

  private usersSubject = new BehaviorSubject<User[]> ([
    { 
      id : '100',
      userId: 1, 
      fullName: 'Selvamani', 
      password:'12345678', 
      emailId:'selvamani@gmail.com', 
      role: roleEnum.User, 
      createdBy: 'selvamani', 
      updatedOn: undefined,
      createdOn:undefined, 
      isActive: true, 
      isLoggedIn:false, 
      updatedBy: undefined ,
      profilePhoto: '',
    }
  ]);
  
  userList$ = this.usersSubject.asObservable();

  nextUserId$ = this.userList$.pipe(
    map(users => {
      if (!users || users.length === 0) return 1; // start from 1 if list is empty
      const lastUser = users[users.length - 1];
      return lastUser.userId + 1;
    })
  );
  get currentUsers(): User[] {
    return this.usersSubject.value;
  }
  getNewUserId(){
    const maxId = this.currentUsers.length > 0
      ? Math.max(...this.currentUsers.map(u => u.userId))
      : 0;
      return maxId + 1;;
  }
  toggleActive(id: number): void {
    const updatedUsers = this.currentUsers.map(u =>
      u.userId === id ? { ...u, isActive: !u.isActive } : u
    );
    this.usersSubject.next(updatedUsers);
  }
  updateUser(updatedUser: User): void {
    const updatedUsers = this.currentUsers.map(u =>
      u.userId === updatedUser.userId ? { ...updatedUser } : u
    );
    this.usersSubject.next(updatedUsers);
  }
  addUser(newUser: User): void {
    this.usersSubject.next([...this.currentUsers, newUser]);
  }
  deleteUser(id: number): void {
    const updatedUsers = this.currentUsers.filter(u => u.userId !== id);
    this.usersSubject.next(updatedUsers);
  }

  authenticate(email: string, password: string): Observable<User> {
    const user = this.currentUsers.find(u => u.emailId.toLowerCase() === email.toLowerCase() && u.password.toLowerCase() === password.toLowerCase());
    if (!user) {
      return throwError(() => new Error('Invalid email or password.'));
    }
    if (!user.isActive) {
      return throwError(() => new Error('Your account is deactivated.'));
    }
    return of(user);
  }
  register(newUser: Omit<User, 'createdBy' |'updatedBy'|'role' | 'isActive' | 'isLoggedIn' | 'createdOn' | 'updatedOn'>): Observable<User> {
    // 1️⃣ Check if user already exists
    const exists = this.currentUsers.some(u => u.emailId === newUser.emailId);
    if (exists) {
      return throwError(() => new Error('Email already registered.'));
    }
  
    const createdUser: User = {
      ...newUser,
      isActive: true,
      isLoggedIn: false,
      createdOn: new Date(),
      updatedOn: undefined,
      createdBy: newUser.fullName,
      updatedBy: undefined,
      role: roleEnum.User,
    };
  
    // 4️⃣ Add new user to the BehaviorSubject
    this.usersSubject.next([...this.currentUsers, createdUser]);
  
    // 5️⃣ Return observable of the created user
    return of(createdUser);
  }
  
}
