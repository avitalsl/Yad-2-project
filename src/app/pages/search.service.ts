import { Injectable } from '@angular/core';
import { DataService } from '../services/data.service';
import { Ad } from '../models/ad.model';
import { BehaviorSubject } from 'rxjs';

@Injectable()
export class SearchService {
  apartmentOptions: string[] = ["typeOption1", "typeOption2", "typeOption3", "typeOption4", 
  "typeOption5", "typeOption6", "typeOption7", "typeOption8", "typeOption9", "typeOption10", 
  "typeOption11", "typeOption12"]
  houseOptions: string[] = ["typeOption13", "typeOption14", "typeOption15", 
  "typeOption16", "typeOption17"]
  otherOptions: string[] = ["typeOption18", "typeOption19", "typeOptio20", 
  "typeOption21", "typeOption22", "typeOption23", "typeOption24"]

  allAds: Ad[] = []
  private filteredAdsSubject = new BehaviorSubject<Ad[]>([]);
  filteredAds$ = this.filteredAdsSubject.asObservable();

  constructor(private dataService: DataService) {
    this.allAds = this.dataService.getAds()
    this.filteredAdsSubject.next(this.allAds)
   }

  convertHtmlElementToCriteria(element: HTMLElement[]): string[] {
    return element.map(element => (element.textContent?.trim() || ''));
  }

  filterApartmentsByCriteria(elements: HTMLElement[]): void {
    const criteria = this.convertHtmlElementToCriteria(elements);
    this.filteredAdsSubject.next(this.allAds.filter(ad =>
      criteria.some(criterion =>
        Object.values(ad).some(value =>
          value.toString().includes(criterion))
      )
    ));
  }

  getFilteredAds(): Ad[] {
    return this.filteredAdsSubject.getValue();
  }
  
}
