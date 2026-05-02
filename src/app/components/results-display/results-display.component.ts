import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Ad } from '../../models/ad.model';
import { SearchService } from '../../core/services/search.service';

@Component({
    selector: 'app-results-display',
    templateUrl: './results-display.component.html',
    styleUrls: ['./results-display.component.scss'],
    standalone: false
})
export class ResultsDisplayComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  adsToDisplay: Ad[] = [];

  constructor(private searchService: SearchService) {}

  ngOnInit(): void {
    this.searchService.filteredAds$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((ads) => {
      console.log('ResultsDisplayComponent received', ads.length, 'ads from filteredAds$');
      this.adsToDisplay = ads;
    });
  }
}
