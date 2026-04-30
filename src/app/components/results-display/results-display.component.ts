import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { Ad } from '../../models/ad.model';
import { SearchService } from '../../core/services/search.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-results-display',
  templateUrl: './results-display.component.html',
  styleUrls: ['./results-display.component.scss'],
})
export class ResultsDisplayComponent implements OnInit, OnDestroy {
  adsToDisplay: Ad[] = [];
  private subscription: Subscription = new Subscription();

  constructor(private searchService: SearchService) {}

  ngOnInit(): void {
    this.subscription = this.searchService.filteredAds$.subscribe((ads) => {
      console.log('ResultsDisplayComponent received', ads.length, 'ads from filteredAds$');
      this.adsToDisplay = ads;
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
