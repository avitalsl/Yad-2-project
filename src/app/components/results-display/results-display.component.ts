import { Component, Input } from '@angular/core';
import { Ad } from '../../models/ad.model';
import { SearchService } from '../../core/services/search.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-results-display',
  templateUrl: './results-display.component.html',
  styleUrl: './results-display.component.scss'
})
export class ResultsDisplayComponent {
  adsToDisplay: Ad[] = []
  private subscription: Subscription = new Subscription()

  constructor(private searchService: SearchService) { }

  ngOnInit(): void {
    this.subscription = this.searchService.filteredAds$.subscribe(ads => {
      this.adsToDisplay = ads
    })
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

}
