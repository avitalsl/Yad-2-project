import { Injectable } from '@angular/core';
import { DataService } from './data.service';
import { Ad } from '../models/ad.model';
import { BehaviorSubject } from 'rxjs';

interface RangeValue {
  from: number;
  to: number;
}

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  private selectedPropertyFeatures = new BehaviorSubject<string[]>([]);
  selectedPropertyFeatures$ = this.selectedPropertyFeatures.asObservable();

  private selectedPropertyConditions = new BehaviorSubject<string[]>([]);
  selectedPropertyConditions$ = this.selectedPropertyConditions.asObservable();

  private selectedPropertyTypes = new BehaviorSubject<string[]>([]);
  selectedPropertyTypes$ = this.selectedPropertyTypes.asObservable();

  private floorRange = new BehaviorSubject<RangeValue>({ from: 20, to: -1 });
  floorRange$ = this.floorRange.asObservable();

  private sizeRange = new BehaviorSubject<RangeValue>({ from: 500, to: 0 });
  sizeRange$ = this.sizeRange.asObservable();

  private builtRange = new BehaviorSubject<RangeValue>({ from: 500, to: 0 });
  builtRange$ = this.builtRange.asObservable();

  private entryDate = new BehaviorSubject<string>('');
  entryDate$ = this.entryDate.asObservable();

  private immediateEntry = new BehaviorSubject<boolean>(false);
  immediateEntry$ = this.immediateEntry.asObservable();

  private freeSearchText = new BehaviorSubject<string>('');
  freeSearchText$ = this.freeSearchText.asObservable();

  togglePropertyFeature(feature: string) {
    const currentFeatures = this.selectedPropertyFeatures.value;
    const index = currentFeatures.indexOf(feature);
    
    if (index === -1) {
      this.selectedPropertyFeatures.next([...currentFeatures, feature]);
    } else {
      currentFeatures.splice(index, 1);
      this.selectedPropertyFeatures.next([...currentFeatures]);
    }
    console.log(this.selectedPropertyFeatures.value);
  }

  getSelectedPropertyFeatures(): string[] {
    return this.selectedPropertyFeatures.value;
  }

  updateFloorRange(range: RangeValue) {
    this.floorRange.next(range);
  }

  updateSizeRange(range: RangeValue) {
    this.sizeRange.next(range);
  }

  updateBuiltRange(range: RangeValue) {
    this.builtRange.next(range);
  }

  getFloorRange(): RangeValue {
    return this.floorRange.value;
  }

  getSizeRange(): RangeValue {
    return this.sizeRange.value;
  }

  getBuiltRange(): RangeValue {
    return this.builtRange.value;
  }

  updateEntryDate(date: string) {
    this.entryDate.next(date);
  }

  getEntryDate(): string {
    return this.entryDate.value;
  }

  updateImmediateEntry(immediate: boolean) {
    this.immediateEntry.next(immediate);
  }

  getImmediateEntry(): boolean {
    return this.immediateEntry.value;
  }

  updateFreeSearchText(text: string) {
    this.freeSearchText.next(text);
  }

  getFreeSearchText(): string {
    return this.freeSearchText.value;
  }

  togglePropertyCondition(condition: string) {
    const currentConditions = this.selectedPropertyConditions.value;
    const index = currentConditions.indexOf(condition);
    if (index === -1) {
      this.selectedPropertyConditions.next([...currentConditions, condition]);
    } else {
      currentConditions.splice(index, 1);
      this.selectedPropertyConditions.next([...currentConditions]);
    }
    console.log(this.selectedPropertyConditions.value);
  }

  getSelectedPropertyConditions(): string[] {
    return this.selectedPropertyConditions.value;
  }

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

  filterApartmentsByCriteria(types: string[], priceRange?: { min?: number; max?: number }, rooms?: string[]): void {
    const criteria = types;
    
    this.filteredAdsSubject.next(this.allAds.filter(ad => {
      const matchesCriteria = criteria.length === 0 || criteria.some(criterion =>
        Object.values(ad).some(value =>
          value.toString().includes(criterion))
      );

      const matchesPrice = !priceRange || this.isInPriceRange(ad.price, priceRange.min, priceRange.max);
      const matchesRooms = !rooms?.length || rooms.includes(ad.numOfRooms?.toString() || '');

      return matchesCriteria && matchesPrice && matchesRooms;
    }));
  }

  private isInPriceRange(price: string | number, min?: number, max?: number): boolean {
    const numericPrice = typeof price === 'string' ? parseInt(price) : price;
    if (!min && !max) return true;
    if (min && !max) return numericPrice >= min;
    if (!min && max) return numericPrice <= max;
    return numericPrice >= (min || 0) && numericPrice <= (max || Infinity);
  }

  getFilteredAds(): Ad[] {
    return this.filteredAdsSubject.getValue();
  }
  
  // Methods for managing selected property types
  updateSelectedPropertyTypes(ids: string[]) {
    this.selectedPropertyTypes.next([...ids]);
  }
  
  getSelectedPropertyTypes(): string[] {
    return this.selectedPropertyTypes.value;
  }
  
  addPropertyType(id: string) {
    const currentTypes = this.selectedPropertyTypes.value;
    if (!currentTypes.includes(id)) {
      this.selectedPropertyTypes.next([...currentTypes, id]);
    }
  }
  
  removePropertyType(id: string) {
    const currentTypes = this.selectedPropertyTypes.value;
    const index = currentTypes.indexOf(id);
    if (index !== -1) {
      const updatedTypes = [...currentTypes];
      updatedTypes.splice(index, 1);
      this.selectedPropertyTypes.next(updatedTypes);
    }
  }

  resetAllFilters() {
    // Reset all BehaviorSubjects to their initial values
    this.selectedPropertyFeatures.next([]);
    this.selectedPropertyConditions.next([]);
    this.selectedPropertyTypes.next([]);
    this.floorRange.next({ from: 20, to: -1 });
    this.sizeRange.next({ from: 500, to: 0 });
    this.builtRange.next({ from: 500, to: 0 });
    this.entryDate.next('');
    this.immediateEntry.next(false);
    this.freeSearchText.next('');
  }
}
