import { Injectable, OnInit } from '@angular/core';
import { Ad } from '../../models/ad.model';
import { DataService } from './data.service';

@Injectable({
  providedIn: 'root',
})
export class AdsService implements OnInit {
  private selectedAd: Ad | null = null;
  private newAd: Ad = {
    id: '',
    location: '',
    street: '',
    houseNumber: '',
    floor: '',
    totalFloors: 1,
    onPillars: false,
    neighborhood: '',
    area: '',
    type: '',
    condition: '',
    directions: 1,
    view: 1,
    rearProperty: false,
    updates: false,
    numOfRooms: '',
    bathrooms: '',
    parking: '',
    balcony: '',
    propertyCharacteristics: [''],
    propertyDescription: '',
    numOfPayments: '',
    houseCommitteeFee: '',
    propertyTax: '',
    builtSquareMeters: '',
    gardenSquareMeters: '',
    totalSquareMeters: '',
    price: '',
    pricePerSquareMeter: '',
    entryDate: '',
    immediateEntry: '',
    isFlexible: '',
    isLongTerm: '',
    images: [],
    videos: [],
  };

  constructor(private dataService: DataService) {}

  ngOnInit(): void {}

  setSelectedAd(ad: Ad) {
    this.selectedAd = ad;
  }

  getSelectedAd(): Ad | null {
    return this.selectedAd;
  }

  setNewAd<K extends keyof Ad>(name: K, value: Ad[K]): void {
    this.newAd[name] = value;
  }

  updateNewAd(ad: Partial<Ad>): void {
    this.newAd = { ...this.newAd, ...ad };
  }

  getNewAd(): Ad {
    return { ...this.newAd };
  }

  getAdsList(): Ad[] {
    return this.dataService.adsList;
  }

  getAdById(id: string): Ad {
    return this.dataService.adsList.find((ad) => ad.id === id) || this.newAd;
  }

  addAd(newAd: Ad): void {
    console.log('AdsService.addAd() - Before adding:', this.dataService.adsList.length, 'ads');
    this.dataService.adsList.push(newAd);
    console.log(
      'AdsService.addAd() - After adding:',
      this.dataService.adsList.length,
      'ads, new ID:',
      newAd.id
    );
  }

  adObjectToString(ad: Ad): string {
    return Object.values(ad).join(' ');
  }

  resetNewAd(): void {
    this.newAd = {
      id: '',
      location: '',
      street: '',
      houseNumber: '',
      floor: '',
      totalFloors: 1,
      onPillars: false,
      neighborhood: '',
      area: '',
      type: '',
      condition: '',
      directions: 1,
      view: 1,
      rearProperty: false,
      updates: false,
      numOfRooms: '',
      bathrooms: '',
      parking: '',
      balcony: '',
      propertyCharacteristics: [''],
      propertyDescription: '',
      numOfPayments: '',
      houseCommitteeFee: '',
      propertyTax: '',
      builtSquareMeters: '',
      gardenSquareMeters: '',
      totalSquareMeters: '',
      price: '',
      pricePerSquareMeter: '',
      entryDate: '',
      immediateEntry: '',
      isFlexible: '',
      isLongTerm: '',
      images: [],
      videos: [],
    };
  }

  getAdImages(): string[] {
    return this.newAd.images;
  }

  getAdVideos(): string[] {
    return this.newAd.videos;
  }
}
