import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Ad } from '../../models/ad.model';
import { User } from '../../models/user.model';
import { MOCK_ADS } from '../data/mock-ads';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  adsList: Ad[] = MOCK_ADS;

  private subscribedUsersSubject = new BehaviorSubject<User[]>([{ mail: 'a', password: 'a' }]);
  subscribedUsers$: Observable<User[]> = this.subscribedUsersSubject.asObservable();

  getAds(): Ad[] {
    return this.adsList;
  }

  getSubscribedUsers(): Observable<User[]> {
    return this.subscribedUsers$;
  }

  getCurrentSubscribedUsers(): User[] {
    return this.subscribedUsersSubject.getValue();
  }

  updateSubscribedUsers(users: User[]): void {
    this.subscribedUsersSubject.next(users);
  }
}
