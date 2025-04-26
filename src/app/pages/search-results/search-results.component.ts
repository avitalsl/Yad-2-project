import { Component, OnInit, OnDestroy, ViewChildren, QueryList, ElementRef } from '@angular/core';
import { Subscription } from 'rxjs';
import { SearchService } from '../../services/search.service';
import { Ad } from '../../models/ad.model';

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
  private subscription!: Subscription;

  constructor(private searchService: SearchService) {}

  ngOnInit(): void {
    this.subscription = this.searchService.filteredAds$.subscribe(
      ads => this.filteredAds = ads
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  @ViewChildren('heartIcon') heartIcons!: QueryList<ElementRef>;

  toggleHeart(heartIcon: HTMLElement): void {
    heartIcon.classList.toggle('active');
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
}
