import { Injectable } from '@angular/core';
import { Ad } from '../models/ad.model';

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

}
