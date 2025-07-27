import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CreateAddStepsService } from '../../services/create-add-steps.service';
import { AdsService } from '../../../../core/services/ads.service';
import { SearchService } from '../../../../core/services/search.service';

@Component({
  selector: 'app-step7',
  templateUrl: './step7.component.html',
  styleUrls: ['./step7.component.scss']
})
export class Step7Component implements OnInit {
  constructor(
    public stepsService: CreateAddStepsService,
    private adsService: AdsService,
    private searchService: SearchService,
    private router: Router
  ) {}

  ngOnInit(): void {}

  openPreviousStep() {
    this.stepsService.getPreviousStep();
  }

  createFinalAd(packageType: 'premium' | 'enhanced' | 'basic') {
    // Get the current new ad data
    const newAd = this.adsService.getNewAd();
    
    // Debug: Check image data before finalizing
    console.log('🖼️ DEBUG: New ad images before finalization:', {
      images: newAd.images,
      imageCount: newAd.images?.length || 0,
      firstImagePreview: newAd.images?.[0]?.substring(0, 50) + '...' || 'No image'
    });
    
    // Add package type and generate ID
    newAd.id = 'ad-' + Date.now().toString();
    newAd.packageType = packageType;
    
    // Add the finalized ad to the ads list
    this.adsService.addAd(newAd);
    
    // Log the updated ads list
    console.log('All ads after adding new ad:', this.adsService.getAdsList());
    
    // Refresh search results to include the new ad
    this.searchService.refreshSearchResults();
    
    // Save to localStorage
    this.saveToLocalStorage(newAd);
    
    // Set as the selected ad for viewing
    this.adsService.setSelectedAd(newAd);
    
    // Reset the new ad data for next time
    this.adsService.resetNewAd();
    
    // Navigate to the ad page
    this.router.navigate(['/ad-page']);
  }

  private saveToLocalStorage(ad: any) {
    try {
      // Get existing ads or initialize empty array
      const existingAdsString = localStorage.getItem('userAds');
      const userAds = existingAdsString ? JSON.parse(existingAdsString) : [];
      
      // Add the new ad
      userAds.push(ad);
      
      // Save back to localStorage
      localStorage.setItem('userAds', JSON.stringify(userAds));
      console.log('Ad saved to localStorage successfully');
    } catch (error) {
      console.error('Error saving ad to localStorage:', error);
    }
  }
}
