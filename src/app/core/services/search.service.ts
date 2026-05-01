import { Injectable, inject } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import Fuse from 'fuse.js';
import { Ad } from '../../models/ad.model';
import { DataService } from './data.service';
import { FilterStateService } from './filter-state.service';

const SEARCHABLE_FIELDS: ReadonlyArray<keyof Ad> = [
  'location',
  'street',
  'neighborhood',
  'propertyDescription',
  'type',
  'condition',
];

@Injectable({
  providedIn: 'root',
})
export class SearchService {
  private readonly dataService = inject(DataService);
  private readonly filterState = inject(FilterStateService);

  private readonly filteredAdsSubject = new BehaviorSubject<Ad[]>([]);
  readonly filteredAds$ = this.filteredAdsSubject.asObservable();

  private readonly searchErrorSubject = new BehaviorSubject<string | null>(null);
  readonly searchError$ = this.searchErrorSubject.asObservable();

  private fuse: Fuse<Ad>;

  constructor() {
    const ads = this.dataService.getAds();
    this.fuse = this.createFuse(ads);
    this.filteredAdsSubject.next(ads);
  }

  filterApartmentsByCriteria(
    types: string[],
    priceRange?: { min?: number; max?: number },
    rooms?: string[],
    conditions?: string[],
    freeText?: string
  ): void {
    try {
      const allAds = this.dataService.getAds();
      this.fuse.setCollection(allAds);

      const txt = (freeText || '').trim();
      const idSet = txt ? new Set(this.fuse.search(txt).map((r) => r.item.id)) : null;

      const filtered = allAds.filter((ad) => {
        const matchesType =
          types.length === 0 ||
          types.some((t) => {
            const crit = t.toString().toLowerCase();
            return SEARCHABLE_FIELDS.some((field) => {
              const v = ad[field];
              return typeof v === 'string' && v.toLowerCase().includes(crit);
            });
          });

        const matchesPrice =
          !priceRange || isInPriceRange(ad.price, priceRange.min, priceRange.max);
        const matchesRooms = !rooms?.length || rooms.includes(ad.numOfRooms?.toString() || '');
        const matchesConditions = !conditions?.length || conditions.includes(ad.condition);
        const matchesText = !idSet || idSet.has(ad.id);

        return matchesType && matchesPrice && matchesRooms && matchesConditions && matchesText;
      });

      this.filteredAdsSubject.next(filtered);
      this.searchErrorSubject.next(null);
    } catch (error) {
      console.error('Error in filterApartmentsByCriteria:', error);
      this.searchErrorSubject.next('Failed to filter ads');
      this.filteredAdsSubject.next([]);
    }
  }

  getFilteredAds(): Ad[] {
    return this.filteredAdsSubject.getValue();
  }

  refreshSearchResults(): void {
    const ads = this.dataService.getAds();
    this.fuse = this.createFuse(ads);
    this.filteredAdsSubject.next(ads);
    this.searchErrorSubject.next(null);
  }

  resetAllFilters(): void {
    this.filterState.resetAll();
    this.refreshSearchResults();
  }

  private createFuse(ads: Ad[]): Fuse<Ad> {
    return new Fuse(ads, {
      keys: SEARCHABLE_FIELDS as string[],
      threshold: 0.3,
      includeScore: true,
      minMatchCharLength: 2,
    });
  }
}

function isInPriceRange(price: string | number, min?: number, max?: number): boolean {
  const noFilter = !min && !max;
  if (price === undefined || price === null || price === '') return noFilter;

  const numeric =
    typeof price === 'string' ? parseInt(price.replace(/[^\d]/g, ''), 10) : price;
  if (isNaN(numeric) || numeric < 0) return noFilter;

  if (noFilter) return true;
  if (min && !max) return numeric >= min;
  if (!min && max) return numeric <= max;
  return numeric >= (min || 0) && numeric <= (max || Infinity);
}
