import { Injectable } from '@angular/core';
import { Ad } from '../models/ad.model';
import { User } from '../models/user.model';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  adsList: Ad[] = [{
    residence: 'דירה',
    city: 'תל אביב יפו',
    address: 'באר שבע 20',
    rooms: '2.5',
    floor: 'קומת קרקע',
    areaInSqMeters: '70מ״ר',
    airDirections: '3',
    openView: true,
    isRenovated: true,
    priceInILS: '5,000',
    pictureURL: "/Users/avital/angular/yad2project-v1/src/assets/aparttment_1.jpg"
  },
  {
    residence: 'דירת גן',
    city: 'תל אביב יפו',
    address: 'באר שבע 20',
    rooms: '2.5',
    floor: 'קומת קרקע',
    areaInSqMeters: '70מ״ר',
    airDirections: '3',
    openView: true,
    isRenovated: true,
    priceInILS: '5,000',
    pictureURL: "/Users/avital/angular/yad2project-v1/src/assets/aparttment_1.jpg"
  },
  {
    residence: 'דירה',
    city: 'תל אביב יפו',
    address: 'באר שבע 20',
    rooms: '2.5',
    floor: 'קומת קרקע',
    areaInSqMeters: '70מ״ר',
    airDirections: '3',
    openView: true,
    isRenovated: true,
    priceInILS: '5,000',
    pictureURL: "/Users/avital/angular/yad2project-v1/src/assets/aparttment_1.jpg"
  },
  {
    residence: 'דירה',
    city: 'תל אביב יפו',
    address: 'באר שבע 20',
    rooms: '2.5',
    floor: 'קומת קרקע',
    areaInSqMeters: '70מ״ר',
    airDirections: '3',
    openView: true,
    isRenovated: true,
    priceInILS: '5,000',
    pictureURL: "/Users/avital/angular/yad2project-v1/src/assets/aparttment_1.jpg"
  },
  {
    residence: 'דירה',
    city: 'תל אביב יפו',
    address: 'באר שבע 20',
    rooms: '2.5',
    floor: 'קומת קרקע',
    areaInSqMeters: '70מ״ר',
    airDirections: '3',
    openView: true,
    isRenovated: true,
    priceInILS: '5,000',
    pictureURL: "/Users/avital/angular/yad2project-v1/src/assets/aparttment_1.jpg"
  },
  {
    residence: 'דירה',
    city: 'תל אביב יפו',
    address: 'באר שבע 20',
    rooms: '2.5',
    floor: 'קומת קרקע',
    areaInSqMeters: '70מ״ר',
    airDirections: '3',
    openView: true,
    isRenovated: true,
    priceInILS: '5,000',
    pictureURL: "/Users/avital/angular/yad2project-v1/src/assets/aparttment_1.jpg"
  },
  {
    residence: 'דירה',
    city: 'תל אביב יפו',
    address: 'באר שבע 20',
    rooms: '2.5',
    floor: 'קומת קרקע',
    areaInSqMeters: '70מ״ר',
    airDirections: '3',
    openView: true,
    isRenovated: true,
    priceInILS: '5,000',
    pictureURL: "/Users/avital/angular/yad2project-v1/src/assets/aparttment_1.jpg"
  },
  {
    residence: 'דירה',
    city: 'תל אביב יפו',
    address: 'באר שבע 20',
    rooms: '2.5',
    floor: 'קומת קרקע',
    areaInSqMeters: '70מ״ר',
    airDirections: '3',
    openView: true,
    isRenovated: true,
    priceInILS: '5,000',
    pictureURL: "/Users/avital/angular/yad2project-v1/src/assets/aparttment_1.jpg"
  },
  {
    residence: 'דירה',
    city: 'תל אביב יפו',
    address: 'באר שבע 20',
    rooms: '2.5',
    floor: 'קומת קרקע',
    areaInSqMeters: '70מ״ר',
    airDirections: '3',
    openView: true,
    isRenovated: true,
    priceInILS: '5,000',
    pictureURL: "/Users/avital/angular/yad2project-v1/src/assets/aparttment_1.jpg"
  },
  {
    residence: 'דירה',
    city: 'תל אביב יפו',
    address: 'באר שבע 20',
    rooms: '2.5',
    floor: 'קומת קרקע',
    areaInSqMeters: '70מ״ר',
    airDirections: '3',
    openView: true,
    isRenovated: true,
    priceInILS: '5,000',
    pictureURL: "/Users/avital/angular/yad2project-v1/src/assets/aparttment_1.jpg"
  },]

  getAds(): Ad[] {
    return this.adsList
  }

  subscribedUsersSubject: BehaviorSubject<User[]> = new BehaviorSubject<User[]>([
    { mail: 'a', password: 'a' }
  ])
  subscribedUsers$: Observable<User[]> = this.subscribedUsersSubject.asObservable()

  getSubscribedUsers(): Observable<User[]> {
    return this.subscribedUsers$
  }

  updateSubscribedUsers(users: User[]): void {
    this.subscribedUsersSubject.next(users)
  }

}
