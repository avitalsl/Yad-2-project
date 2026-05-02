import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { DataService } from './data.service';
import { User } from '../../models/user.model';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly dataService = inject(DataService);
  private readonly router = inject(Router);

  isLoggedInSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(true);
  isLoggedIn = this.isLoggedInSubject.asObservable();
  loggedInUser: User | null = null;

  setLoggedIn(value: boolean) {
    this.isLoggedInSubject.next(value);
  }

  getSubscribedUsers(): Observable<User[]> {
    return this.dataService.getSubscribedUsers();
  }

  addSubscribedUser(user: User): void {
    const currentUsers = this.dataService.getCurrentSubscribedUsers();
    this.dataService.updateSubscribedUsers([...currentUsers, user]);
  }

  isUserSubscribed(user: User): boolean {
    const currentUsers = this.dataService.getCurrentSubscribedUsers();
    return currentUsers.some((u) => u.mail === user.mail && u.password === user.password);
  }

  logInUser(user: User): void {
    this.loggedInUser = user;
    this.setLoggedIn(true);
    this.router.navigate(['/personal-page']);
  }

  logOutUser(): void {
    this.loggedInUser = null;
    this.setLoggedIn(false);
    this.router.navigate(['/login-page']);
  }
}
