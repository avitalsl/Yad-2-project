import { Component, OnInit, OnDestroy, ViewChildren, QueryList, ElementRef } from '@angular/core';
import { SearchService } from '../../services/search.service';
import { Ad } from '../../models/ad.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-search-results',
  templateUrl: './search-results.component.html',
  styleUrls: ['./search-results.component.scss']
})
export class SearchResultsComponent implements OnInit, OnDestroy {
  filteredAds: Ad[] = [];
  isDropdownVisible = false;
  selectedOption = 'תאריך';
  options = ['תאריך', 'מחיר- מהזול ליקר', 'מחיר - מהיקר לזול', 'קרוב אליי'];
  
  // Error handling
  searchError: string | null = null;
  private subscriptions: Subscription[] = [];

  newProjectAds = [
    {
      imageUrl: 'assets/aparttment_1.jpg', // Updated path
      title: 'פרויקט היוקרה בתל אביב',
      location: 'תל אביב-יפו',
      priceDetails: 'החל מ-3,500,000 ₪'
    },
    {
      imageUrl: 'assets/building.jpeg', // Updated path
      title: 'נופי הכרמל בחיפה',
      location: 'חיפה',
      priceDetails: 'דירות 4 חדרים החל מ-1,800,000 ₪'
    },
    {
      imageUrl: 'assets/building1.jpeg', // Updated path
      title: 'שכונת הפארק בבאר שבע',
      location: 'באר שבע',
      priceDetails: 'הזדמנות אחרונה! החל מ-1,250,000 ₪'
    }
  ];

  constructor(private searchService: SearchService) {}

  ngOnInit(): void {
    // Subscribe to filtered ads
    const adsSubscription = this.searchService.filteredAds$.subscribe(
      ads => {
        console.log('SearchResultsComponent received', ads.length, 'ads from filteredAds$');
        this.filteredAds = ads;
      }
    );
    this.subscriptions.push(adsSubscription);

    // Subscribe to search errors
    const errorSubscription = this.searchService.searchError$.subscribe(
      error => {
        this.searchError = error;
        if (error) {
          console.warn('Search error in results:', error);
        }
      }
    );
    this.subscriptions.push(errorSubscription);
  }

  ngOnDestroy(): void {
    // Clean up all subscriptions
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  @ViewChildren('heartIcon') heartIcons!: QueryList<ElementRef>;

  toggleHeart(target: EventTarget | null): void {
    if (target instanceof Element) {
      target.classList.toggle('active');
    }
  }

  get filteredAdsCount(): number {
    return this.filteredAds.length
  }

  toggleDropdown() {
    this.isDropdownVisible = !this.isDropdownVisible;
  }

  selectOption(option: string) {
    this.selectedOption = option;
    this.isDropdownVisible = false;
  }

  /**
   * Clear search error manually
   */
  clearError() {
    this.searchError = null;
  }

  /**
   * Retry search operation
   */
  retrySearch() {
    this.searchError = null;
    this.searchService.refreshSearchResults();
  }

  // TrackBy functions for ngFor loops to improve performance
  trackByAdId(index: number, ad: Ad): string {
    return ad.id;
  }

  trackByProjectAdTitle(index: number, ad: { imageUrl: string; title: string; location: string; priceDetails: string }): string {
    return ad.title;
  }

  trackByOption(index: number, option: string): string {
    return option;
  }
}
