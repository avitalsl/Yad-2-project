import { Injectable, OnInit } from '@angular/core';
import { Ad } from '../models/ad.model';
import { DataService } from './data.service';

@Injectable()
export class AdsService implements OnInit {
  adsList: Ad[] = [];
  newAd: Partial<Ad> = {};
  
  constructor(private dataService: DataService){}

  ngOnInit(): void {
  
  }

  setNewAd<K extends keyof Ad>(name: K, value: Ad[K]): void {
    this.newAd[name] = value;
  }
  
  getAdsList(): Ad[] {
    return this.dataService.adsList;
  }

  addAd(newAd: Ad): void{
    this.dataService.adsList.push(newAd);
  }

  adObjectToString(ad: Ad): string {
    return Object.values(ad).join(' ');
  }


}
