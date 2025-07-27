import { Component, Input } from '@angular/core';
import { Ad } from '../../models/ad.model';
import { AdsService } from '../../core/services/ads.service';

@Component({
  selector: 'app-small-ad',
  templateUrl: './small-ad.component.html',
  styleUrl: './small-ad.component.scss'
})
export class SmallAdComponent {
  @Input() ad: Ad | undefined;

  constructor(private adsService: AdsService) {}

  ngOnInit(): void {
    // Debug: Check image data when displaying ads
    if (this.ad?.id?.includes('ad-')) {
      console.log(`🖼️ DEBUG: Small-ad component displaying ad ${this.ad.id}:`, {
        images: this.ad.images,
        imageCount: this.ad.images?.length || 0,
        firstImage: this.ad.images?.[0]?.substring(0, 50) + '...' || 'No image',
        hasValidImage: !!(this.ad.images?.[0])
      });
    }
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    console.log(`🖼️ ERROR: Failed to load image for ad ${this.ad?.id}:`, {
      src: img.src,
      adId: this.ad?.id,
      imageData: this.ad?.images?.[0]?.substring(0, 100) + '...' || 'No image data'
    });
  }

  onImageLoad(event: Event): void {
    const img = event.target as HTMLImageElement;
    console.log(`🖼️ SUCCESS: Image loaded for ad ${this.ad?.id}:`, {
      src: img.src.substring(0, 50) + '...',
      adId: this.ad?.id,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight
    });
  }
}
