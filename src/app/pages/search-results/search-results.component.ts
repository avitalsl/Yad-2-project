import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { SearchService } from '../search.service';
import { Ad } from '../../models/ad.model';

@Component({
  selector: 'app-search-results',
  templateUrl: './search-results.component.html',
  styleUrls: ['./search-results.component.scss']
})
export class SearchResultsComponent implements OnInit {
  filteredAds: Ad[] = []
  isDropdownVisible = false;
  selectedOption = 'תאריך';
  options = ['תאריך', 'מחיר- מהזול ליקר', 'מחיר - מהיקר לזול', 'קרוב אליי'];

  constructor(private searchService: SearchService) {}

  ngOnInit(): void {
    this.filteredAds = this.searchService.getFilteredAds()
  }

  ngAfterViewInit(): void {
    const heartIcons = document.querySelectorAll('.heart-icon');
    heartIcons.forEach(heartIcon => {
      heartIcon.addEventListener('click', () => {
        heartIcon.classList.toggle('active')
      })
    })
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

