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

  // Static price-history chart, expanded into loop-friendly data so the
  // template can render with @for instead of ~360 hand-written SVG elements.
  readonly chartGridLineYs = [280, 210.66666666666669, 141.33333333333331, 20];
  readonly chartXTicks: { x: number; label: string }[] = [
    { x: 60, label: '2023-1' },
    { x: 114.08, label: '2023-3' },
    { x: 168.16, label: '2023-5' },
    { x: 222.24, label: '2023-7' },
    { x: 276.32, label: '2023-9' },
    { x: 330.4, label: '2023-11' },
    { x: 384.48, label: '2024-1' },
    { x: 438.56, label: '2024-3' },
    { x: 492.64, label: '2024-5' },
    { x: 546.72, label: '2024-7' },
    { x: 600.8, label: '2024-9' },
    { x: 654.88, label: '2024-11' },
    { x: 708.96, label: '2025-1' },
  ];
  readonly chartYTicks: { y: number; label: string }[] = [
    { y: 280, label: '1.7K' },
    { y: 210.66666666666669, label: '2.1K' },
    { y: 141.33333333333331, label: '2.5K' },
    { y: 20, label: '3.2K' },
  ];
  readonly chartLinePath =
    'M60,150L87.04,158.667L114.08,150L141.12,150L168.16,150L195.2,150L222.24,141.333L249.28,141.333L276.32,141.333L303.36,150L330.4,158.667L357.44,167.333L384.48,176L411.52,184.667L438.56,176L465.6,176L492.64,176L519.68,176L546.72,176L573.76,176L600.8,167.333L627.84,167.333L654.88,167.333L681.92,176L708.96,167.333L736,176';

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
