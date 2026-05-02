import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { Ad } from '../../models/ad.model';
import { AdsService } from '../../core/services/ads.service';
import { DropdownService } from '../../shared/services/dropdown.service';

@Component({
    selector: 'app-ad-page',
    templateUrl: './ad-page.component.html',
    styleUrls: ['./ad-page.component.scss'],
    standalone: false
})
export class AdPageComponent implements OnInit {
  ad: Ad | null = null;
  galleryItems = [
    { title: 'עמל א', description: 'חוות דעת • חופשה • נ-א • חופשה...' },
    { title: 'ע״ש בוריס', description: 'חוות דעת • חופשה • נ-א • חופשה...' },
    { title: 'ממלכתי גליל מערבי', description: 'חוות דעת • חופשה • נ-א • חופשה...' },
    { title: 'חטיבה גליל תחתון', description: 'חוות דעת • חופשה • נ-א • חופשה...' },
    { title: 'תיכון נגב', description: 'חוות דעת • חופשה • נ-א • חופשה...' },
    { title: 'בית חינוך שפלה', description: 'חוות דעת • חופשה • נ-א • חופשה...' },
    { title: 'תיכון עמרני', description: 'חוות דעת • חופשה • נ-א • חופשה...' },
  ];
  similarAds: Ad[] = [];

  @ViewChild('gallery_1') gallery_1!: ElementRef;
  @ViewChild('gallery_2') gallery_2!: ElementRef;

  constructor(
    private adsService: AdsService,
    private router: Router,
    private dropdownService: DropdownService
  ) {}

  ngOnInit(): void {
    this.ad = this.adsService.getSelectedAd();
    if (!this.ad) {
      this.router.navigate(['/search-results']);
    } else {
      // Translate property type to Hebrew if it's in English
      if (this.ad.type) {
        this.ad.type = this.getHebrewPropertyType(this.ad.type);
      }
      this.loadSimilarAds();
    }
    console.log(this.similarAds);
  }

  /**
   * Converts English property type values to their Hebrew display labels
   */
  getHebrewPropertyType(typeValue: string): string {
    const propertyTypes = this.dropdownService.getPropertyTypeOptions();
    const matchingType = propertyTypes.find((type) => type.value === typeValue);
    return matchingType ? matchingType.label : typeValue; // Return Hebrew label or original if not found
  }

  loadSimilarAds(): void {
    const allAds = this.adsService.getAdsList();
    console.log(allAds);
    this.similarAds = allAds.filter(
      (ad) =>
        ad.location === this.ad?.location ||
        ad.street === this.ad?.street ||
        ad.neighborhood === this.ad?.neighborhood ||
        ad.floor === this.ad?.floor ||
        ad.bathrooms === this.ad?.bathrooms ||
        ad.condition === this.ad?.condition ||
        (ad.balcony === this.ad?.balcony && ad.id !== this.ad.id)
    );
  }

  scrollLeft(galleryName: string): void {
    const gallery = galleryName === 'gallery_1' ? this.gallery_1 : this.gallery_2;
    gallery.nativeElement.scrollBy({ left: -250, behavior: 'smooth' });
  }

  scrollRight(galleryName: string): void {
    const gallery = galleryName === 'gallery_1' ? this.gallery_1 : this.gallery_2;
    gallery.nativeElement.scrollBy({ left: 250, behavior: 'smooth' });
  }
}
