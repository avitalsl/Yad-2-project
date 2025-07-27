import { Injectable, OnDestroy } from '@angular/core';
import { DataService } from './data.service';
import { Ad } from '../../models/ad.model';
import { BehaviorSubject, Subject, debounceTime, distinctUntilChanged, switchMap, catchError, of, takeUntil } from 'rxjs';
import Fuse from 'fuse.js';

interface RangeValue {
  from: number;
  to: number;
}

@Injectable({
  providedIn: 'root'
})
export class SearchService implements OnDestroy {
  private selectedPropertyFeatures = new BehaviorSubject<string[]>([]);
  selectedPropertyFeatures$ = this.selectedPropertyFeatures.asObservable();

  private selectedPropertyConditions = new BehaviorSubject<string[]>([]);
  selectedPropertyConditions$ = this.selectedPropertyConditions.asObservable();

  private selectedPropertyTypes = new BehaviorSubject<string[]>([]);
  selectedPropertyTypes$ = this.selectedPropertyTypes.asObservable();

  // Fixed initial range values to be logical
  private floorRange = new BehaviorSubject<RangeValue>({ from: 0, to: 50 });
  floorRange$ = this.floorRange.asObservable();

  private sizeRange = new BehaviorSubject<RangeValue>({ from: 0, to: 500 });
  sizeRange$ = this.sizeRange.asObservable();

  private builtRange = new BehaviorSubject<RangeValue>({ from: 1950, to: new Date().getFullYear() });
  builtRange$ = this.builtRange.asObservable();

  private entryDate = new BehaviorSubject<string>('');
  entryDate$ = this.entryDate.asObservable();

  private immediateEntry = new BehaviorSubject<boolean>(false);
  immediateEntry$ = this.immediateEntry.asObservable();

  private freeSearchText = new BehaviorSubject<string>('');
  freeSearchText$ = this.freeSearchText.asObservable();

  // Add debounced search subject
  private freeSearchSubject = new Subject<string>();
  
  // Add error handling subject
  private searchErrorSubject = new BehaviorSubject<string | null>(null);
  searchError$ = this.searchErrorSubject.asObservable();

  // Add destroy subject for subscription cleanup
  private destroy$ = new Subject<void>();

  private fuse!: Fuse<Ad>;

  // Optimized searchable fields for better performance
  private readonly SEARCHABLE_FIELDS = ['location', 'street', 'neighborhood', 'propertyDescription', 'type', 'condition'];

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
    if (this.isValidRange(range, 0, 100)) {
      this.floorRange.next(range);
    } else {
      this.searchErrorSubject.next('Invalid floor range');
    }
  }

  updateSizeRange(range: RangeValue) {
    if (this.isValidRange(range, 0, 1000)) {
      this.sizeRange.next(range);
    } else {
      this.searchErrorSubject.next('Invalid size range');
    }
  }

  updateBuiltRange(range: RangeValue) {
    const currentYear = new Date().getFullYear();
    if (this.isValidRange(range, 1800, currentYear)) {
      this.builtRange.next(range);
    } else {
      this.searchErrorSubject.next('Invalid built year range');
    }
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
    this.freeSearchSubject.next(text);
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

  private filteredAdsSubject = new BehaviorSubject<Ad[]>([]);
  filteredAds$ = this.filteredAdsSubject.asObservable();

  constructor(private dataService: DataService) {
    this.refreshInitialState();
    this.setupDebouncedSearch();
  }

  /**
   * Setup debounced search for free text to prevent excessive filtering
   */
  private setupDebouncedSearch(): void {
    this.freeSearchSubject.pipe(
      debounceTime(300), // Wait 300ms after user stops typing
      distinctUntilChanged(), // Only emit if value changed
      switchMap(searchText => {
        try {
          this.freeSearchText.next(searchText);
          this.searchErrorSubject.next(null); // Clear any previous errors
          return of(searchText);
        } catch (error) {
          this.searchErrorSubject.next('Search error occurred');
          console.error('Search error:', error);
          return of('');
        }
      }),
      catchError(error => {
        this.searchErrorSubject.next('Search error occurred');
        console.error('Search error:', error);
        return of('');
      }),
      takeUntil(this.destroy$)
    ).subscribe();
  }

  private refreshInitialState(): void {
    try {
      const currentAds = this.dataService.getAds();
      console.log('🔄 SearchService.refreshInitialState() called, got', currentAds.length, 'ads');
      console.log('🔄 Ad IDs in refreshInitialState:', currentAds.map(ad => ad.id));
      this.filteredAdsSubject.next(currentAds);
      console.log('🔄 SearchService.filteredAdsSubject emitted', currentAds.length, 'ads');
      
      // Cleanup previous Fuse instance if exists
      if (this.fuse) {
        this.fuse.setCollection([]);
      }
      
      // Initialize Fuse.js for free-text search with optimized configuration
      this.fuse = new Fuse(currentAds, {
        keys: this.SEARCHABLE_FIELDS,
        threshold: 0.3,
        includeScore: true,
        minMatchCharLength: 2
      });
      
      this.searchErrorSubject.next(null); // Clear any errors
    } catch (error) {
      this.searchErrorSubject.next('Failed to initialize search');
      console.error('Error initializing search:', error);
    }
  }

  /**
   * Optimized filtering with better performance and error handling
   */
  filterApartmentsByCriteria(types: string[], priceRange?: { min?: number; max?: number }, rooms?: string[], conditions?: string[], freeText?: string): void {
    try {
      const allAds = this.dataService.getAds();
      const criteria = types;
      console.log('🔍 filterApartmentsByCriteria called with:', { types, priceRange, rooms, conditions, freeText });
      console.log('🔍 Total ads available for filtering:', allAds.length);
      console.log('🔍 All ad IDs:', allAds.map(ad => ad.id));
      
      // Validate inputs
      if (!Array.isArray(allAds)) {
        throw new Error('Invalid ads data');
      }
      
      // Update Fuse collection and prepare free-text matches
      this.fuse.setCollection(allAds);
      const txt = (freeText || '').trim();
      const idSet = txt ? new Set(this.fuse.search(txt).map(r => r.item.id)) : new Set<string>();
      console.log('🔍 Free text search results:', txt ? Array.from(idSet) : 'No free text search');

      const filteredAds = allAds.filter(ad => {
        try {
          // Optimized criteria matching - use specific fields instead of Object.values
          const matchesCriteria = criteria.length === 0 || criteria.some(criterion => {
            const crit = criterion.toString().toLowerCase();
            return this.SEARCHABLE_FIELDS.some(field => {
              const fieldValue = ad[field as keyof Ad];
              return fieldValue && fieldValue.toString().toLowerCase().includes(crit);
            });
          });

          const matchesPrice = !priceRange || this.isInPriceRange(ad.price, priceRange.min, priceRange.max);
          
          // Debug price filtering for new ads
          if (ad.id.includes('ad-')) {
            console.log(`🔍 DEBUG Ad ${ad.id} price details:`, {
              rawPrice: ad.price,
              priceType: typeof ad.price,
              priceRange: priceRange,
              matchesPrice: matchesPrice,
              fullAd: ad
            });
          }
          const matchesRooms = !rooms?.length || rooms.includes(ad.numOfRooms?.toString() || '');
          const matchesConditions = !conditions?.length || conditions.includes(ad.condition);
          const matchesText = !txt || idSet.has(ad.id);

          const result = matchesCriteria && matchesPrice && matchesRooms && matchesConditions && matchesText;
          
          // Debug logging for each ad
          console.log(`🔍 Ad ${ad.id}: criteria=${matchesCriteria}, price=${matchesPrice}, rooms=${matchesRooms}, conditions=${matchesConditions}, text=${matchesText} → ${result ? 'INCLUDED' : 'EXCLUDED'}`);
          
          return result;
        } catch (error) {
          console.error('🔍 Error filtering ad:', ad.id, error);
          return false; // Exclude problematic ads
        }
      });
      
      console.log('filterApartmentsByCriteria filtered', allAds.length, 'ads to', filteredAds.length, 'ads');
      this.filteredAdsSubject.next(filteredAds);
      this.searchErrorSubject.next(null); // Clear any errors on success
      
    } catch (error) {
      this.searchErrorSubject.next('Failed to filter ads');
      console.error('Error in filterApartmentsByCriteria:', error);
      // Fallback to empty results on error
      this.filteredAdsSubject.next([]);
    }
  }

  private isInPriceRange(price: string | number, min?: number, max?: number): boolean {
    try {
      // Handle undefined, null, or empty price - if no price range is specified, include the ad
      if (price === undefined || price === null || price === '') {
        console.log('🔍 Price is undefined/null/empty, no price range specified:', !min && !max);
        return !min && !max; // Only include if no price filtering is requested
      }
      
      const numericPrice = typeof price === 'string' ? parseInt(price.replace(/[^\d]/g, ''), 10) : price;
      
      // Validate numeric price
      if (isNaN(numericPrice) || numericPrice < 0) {
        console.log('🔍 Invalid numeric price:', numericPrice, 'from:', price);
        return !min && !max; // Only include if no price filtering is requested
      }
      
      if (!min && !max) return true;
      if (min && !max) return numericPrice >= min;
      if (!min && max) return numericPrice <= max;
      return numericPrice >= (min || 0) && numericPrice <= (max || Infinity);
    } catch (error) {
      console.error('Error in price range validation:', error);
      return !min && !max; // Only include if no price filtering is requested
    }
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

  /**
   * Validate range values
   */
  private isValidRange(range: RangeValue, min: number, max: number): boolean {
    return range.from >= min && range.to <= max && range.from <= range.to;
  }

  resetAllFilters() {
    try {
      // Reset all BehaviorSubjects to their initial values
      this.selectedPropertyFeatures.next([]);
      this.selectedPropertyConditions.next([]);
      this.selectedPropertyTypes.next([]);
      this.floorRange.next({ from: 0, to: 50 });
      this.sizeRange.next({ from: 0, to: 500 });
      this.builtRange.next({ from: 1950, to: new Date().getFullYear() });
      this.entryDate.next('');
      this.immediateEntry.next(false);
      this.freeSearchText.next('');
      
      // Clear any errors
      this.searchErrorSubject.next(null);
      
      // Refresh with current data
      this.refreshInitialState();
    } catch (error) {
      this.searchErrorSubject.next('Failed to reset filters');
      console.error('Error resetting filters:', error);
    }
  }

  refreshSearchResults(): void {
    this.refreshInitialState();
  }

  /**
   * Cleanup method for proper resource management
   */
  ngOnDestroy(): void {
    // Signal all subscriptions to complete
    this.destroy$.next();
    this.destroy$.complete();
    
    if (this.fuse) {
      this.fuse.setCollection([]);
    }
    this.freeSearchSubject.complete();
    this.searchErrorSubject.complete();
  }
  
}
