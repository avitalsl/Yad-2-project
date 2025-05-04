import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { Ad } from '../../models/ad.model';
import { AdsService } from '../../core/services/ads.service';

@Component({
  selector: 'app-ad-page',
  templateUrl: './ad-page.component.html',
  styleUrls: ['./ad-page.component.scss']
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
    { title: 'תיכון עמרני', description: 'חוות דעת • חופשה • נ-א • חופשה...' }
  ];
  similarAds: Ad[] = []

  @ViewChild('gallery_1') gallery_1!: ElementRef;
  @ViewChild('gallery_2') gallery_2!: ElementRef;

  constructor(private adsService: AdsService, private router: Router) {}

  ngOnInit(): void {
    this.ad = this.adsService.getSelectedAd();
    if (!this.ad) {
      this.router.navigate(['/search-results']);
    } else {
      this.loadSimilarAds();
    }
    console.log(this.similarAds);
  }

  loadSimilarAds(): void {
    const allAds = this.adsService.getAdsList();
    console.log(allAds);
    this.similarAds = allAds.filter(ad => ad.location === this.ad?.location || 
      ad.street === this.ad?.street || ad.neighborhood === this.ad?.neighborhood ||
      ad.floor === this.ad?.floor || ad.bathrooms === this.ad?.bathrooms ||
      ad.condition === this.ad?.condition || ad.balcony === this.ad?.balcony 
      && ad.id !== this.ad.id);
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
