import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdsService } from '../../core/services/ads.service';
import { DataService } from '../../core/services/data.service';
import { Ad } from '../../models/ad.model';

@Component({
  selector: 'app-ad',
  templateUrl: './ad.component.html',
  styleUrls: ['./ad.component.scss'],
})
export class AdComponent implements OnInit {
  @Input() rentAd!: Ad;

  constructor(
    private router: Router,
    private adsService: AdsService
  ) {}

  ngOnInit(): void {
    // Debug: Check image data when displaying ads
    if (this.rentAd?.id?.includes('ad-')) {
      console.log(`🖼️ DEBUG: Ad component displaying ad ${this.rentAd.id}:`, {
        images: this.rentAd.images,
        imageCount: this.rentAd.images?.length || 0,
        firstImage: this.rentAd.images?.[0]?.substring(0, 50) + '...' || 'No image',
        hasValidImage: !!this.rentAd.images?.[0],
      });
    }
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    console.log(`🖼️ ERROR: Failed to load image for ad ${this.rentAd?.id}:`, {
      src: img.src,
      adId: this.rentAd?.id,
      imageData: this.rentAd?.images?.[0]?.substring(0, 100) + '...' || 'No image data',
    });
  }

  onImageLoad(event: Event): void {
    const img = event.target as HTMLImageElement;
    console.log(`🖼️ SUCCESS: Image loaded for ad ${this.rentAd?.id}:`, {
      src: img.src.substring(0, 50) + '...',
      adId: this.rentAd?.id,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
    });
  }

  navigateToAdPage() {
    this.adsService.setSelectedAd(this.rentAd);
    this.router.navigate(['/ad-page']);
  }
}
