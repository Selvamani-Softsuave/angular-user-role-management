import { Injectable } from '@angular/core';
import { UserService } from './user-service';
import { roleEnum, User } from '../model/user.model';
import { BehaviorSubject, map, Observable, of, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class UserHttpService {

  
  baseUrl: string = "http://localhost:3000/users"
  private users$ = new BehaviorSubject<User[]>([]);
  users = this.users$.asObservable();

  private currentUserBeh = new BehaviorSubject<User | null>(null);
  currentUser$ = this.currentUserBeh.asObservable();

  constructor(private userService: UserService, private httpClient: HttpClient, private route: Router) {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      const user: User = JSON.parse(savedUser);
      this.currentUserBeh.next(user);
    }
   }

  get currentUser(): User | null{
    return this.currentUserBeh.value;
  }

  get currentUsers(): User[] {
    this.getAllUsers();
    return this.users$.value;
  }

  getUserRole(): roleEnum | null {
    return this.currentUser?.role || null;
  }

  getAllUsers() {
    this.httpClient.get<User[]>(this.baseUrl).subscribe({
      next: (res) => {
        this.users$.next(res);
        console.log(res);
      },
      error: (err) => {
        console.log(err);
      }
    });

  }

  signIn(email: string, password: string): Observable<User> {
    return this.httpClient.get<User[]>(this.baseUrl).pipe(
      map(users => {
        const user = users.find(
          u => u.emailId.toLowerCase() === email.toLowerCase() &&
            u.password.toLowerCase() === password.toLowerCase()
        );
        if (user != undefined) {
          this.currentUserBeh.next(user);
          localStorage.setItem('currentUser', JSON.stringify(user));
        }

        if (!user) throw new Error('Invalid email or password.');
        if (!user.isActive) throw new Error('Your account is deactivated.');

        return user;
      })
    );
  }

  signUp(newUser: Omit<User,  'createdBy' | 'updatedBy' | 'role' | 'isActive' | 'isLoggedIn' | 'createdOn' | 'updatedOn'>): Observable<User> {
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
    return this.httpClient.post<User>(this.baseUrl, createdUser);
  }
  logOut() {
    localStorage.removeItem('currentUser');
    this.currentUserBeh.next(null);
    this.getAllUsers();
    this.route.navigateByUrl('/auth/signin');
  }

  getNewUserId() {
    return this.httpClient.get<User[]>(this.baseUrl).pipe(
      map(users => {
        const maxId = users.length > 0 ? Math.max(...users.map(u => u.userId)) : 0;
        return maxId + 1;
      }));
  }

  getUserList() {
    return this.userService.userList$;
  }

  toggleActive(id: string | null | undefined, user: User | undefined | null) {

    this.httpClient.patch<User>(`${this.baseUrl}/${id}`, user).subscribe({
      next: (res) => {
        this.currentUserBeh.next(res);
      }
    });

  }
  updateUser(user: User) {
    return this.httpClient.put<User>(`${this.baseUrl}/${user.id}`, user).subscribe({
      next: (res) => {
        console.log("User updated successfuly!");

        if (this.currentUser?.userId == user.userId) {
          this.currentUserBeh.next(res);
        }
        this.getAllUsers();
        this.route.navigate(['/users/list']);
      },
      error: (err) => {
        console.log("Error occured during update!" + err);

      }
    });
  }

  deleteUser(id: string | undefined | null) {
    return this.httpClient.delete<User>(`${this.baseUrl}/${id}`).subscribe({
      next: (res) => {
        console.log('User deleted successfully!');
        if (this.currentUser?.userId == res.userId) {
          this.currentUserBeh.next(res);
        }
        this.getAllUsers();
      }, error: (err) => {
        console.log("Error occured during delete process" + err);
      }
    })
  }
}
