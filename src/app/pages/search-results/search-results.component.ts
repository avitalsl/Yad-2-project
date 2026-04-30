import { Component, OnInit, OnDestroy } from '@angular/core';
import { SearchService } from '../../core/services/search.service';
import { Ad } from '../../models/ad.model';
import { Subscription } from 'rxjs';

// הוספת ממשק למסמן מפה
interface MapMarker {
  position: google.maps.LatLngLiteral;
  title: string;
  info: {
    price: string;
    rooms: string;
    address: string;
    adId: string;
  };
}

@Component({
  selector: 'app-search-results',
  templateUrl: './search-results.component.html',
  styleUrls: ['./search-results.component.scss'],
})
export class SearchResultsComponent implements OnInit, OnDestroy {
  filteredAds: Ad[] = [];
  favoritedProjectTitles = new Set<string>();
  isDropdownVisible = false;
  selectedOption = 'תאריך';
  options = ['תאריך', 'מחיר- מהזול ליקר', 'מחיר - מהיקר לזול', 'קרוב אליי'];

  // Error handling
  searchError: string | null = null;
  private subscriptions: Subscription[] = [];

  // הוספת מאפייני מפה
  mapCenter: google.maps.LatLngLiteral = { lat: 32.0853, lng: 34.7818 }; // תל אביב כמרכז ברירת מחדל
  mapZoom = 11;
  mapMarkers: MapMarker[] = [];
  mapOptions: google.maps.MapOptions = {
    mapTypeId: 'roadmap',
    zoomControl: true,
    scrollwheel: true,
    disableDoubleClickZoom: false,
    maxZoom: 18,
    minZoom: 8,
  };

  newProjectAds = [
    {
      imageUrl: 'assets/aparttment_1.jpg', // Updated path
      title: 'פרויקט היוקרה בתל אביב',
      location: 'תל אביב-יפו',
      priceDetails: 'החל מ-3,500,000 ₪',
    },
    {
      imageUrl: 'assets/building.jpeg', // Updated path
      title: 'נופי הכרמל בחיפה',
      location: 'חיפה',
      priceDetails: 'דירות 4 חדרים החל מ-1,800,000 ₪',
    },
    {
      imageUrl: 'assets/building1.jpeg', // Updated path
      title: 'שכונת הפארק בבאר שבע',
      location: 'באר שבע',
      priceDetails: 'הזדמנות אחרונה! החל מ-1,250,000 ₪',
    },
  ];

  constructor(private searchService: SearchService) {}

  ngOnInit(): void {
    // Subscribe to filtered ads
    const adsSubscription = this.searchService.filteredAds$.subscribe((ads) => {
      console.log('SearchResultsComponent received', ads.length, 'ads from filteredAds$');
      this.filteredAds = ads;
      // עדכון מסמני המפה כאשר המודעות משתנות
      this.updateMapMarkers(ads);
    });
    this.subscriptions.push(adsSubscription);

    // Subscribe to search errors
    const errorSubscription = this.searchService.searchError$.subscribe((error) => {
      this.searchError = error;
      if (error) {
        console.warn('Search error in results:', error);
      }
    });
    this.subscriptions.push(errorSubscription);
  }

  ngOnDestroy(): void {
    // Clean up all subscriptions
    this.subscriptions.forEach((sub) => sub.unsubscribe());
  }

  toggleHeart(projectTitle: string): void {
    if (this.favoritedProjectTitles.has(projectTitle)) {
      this.favoritedProjectTitles.delete(projectTitle);
    } else {
      this.favoritedProjectTitles.add(projectTitle);
    }
  }

  isFavorited(projectTitle: string): boolean {
    return this.favoritedProjectTitles.has(projectTitle);
  }

  get filteredAdsCount(): number {
    return this.filteredAds.length;
  }

  toggleDropdown() {
    this.isDropdownVisible = !this.isDropdownVisible;
  }

  selectOption(option: string) {
    this.selectedOption = option;
    this.isDropdownVisible = false;
  }

  /**
   * Clear search error manually
   */
  clearError() {
    this.searchError = null;
  }

  /**
   * Retry search operation
   */
  retrySearch() {
    this.searchError = null;
    this.searchService.refreshSearchResults();
  }

  // TrackBy functions for ngFor loops to improve performance
  trackByAdId(index: number, ad: Ad): string {
    return ad.id;
  }

  trackByProjectAdTitle(
    index: number,
    ad: { imageUrl: string; title: string; location: string; priceDetails: string }
  ): string {
    return ad.title;
  }

  trackByOption(index: number, option: string): string {
    return option;
  }

  // פונקציה ליצירת מסמני מפה מהמודעות
  private updateMapMarkers(ads: Ad[]): void {
    this.mapMarkers = [];

    ads.forEach((ad) => {
      // יצירת כתובת מלאה
      const fullAddress = `${ad.street} ${ad.houseNumber}, ${ad.neighborhood}, ${ad.location}, ישראל`;

      // המרת כתובת לקואורדינטות (דוגמה עם קואורדינטות סטטיות)
      // בפועל תצטרך להשתמש ב-Google Geocoding API
      const coordinates = this.getCoordinatesForAddress(ad.location, ad.neighborhood);

      if (coordinates) {
        this.mapMarkers.push({
          position: coordinates,
          title: `${ad.numOfRooms} חדרים ב${ad.neighborhood}`,
          info: {
            price: ad.price,
            rooms: ad.numOfRooms,
            address: fullAddress,
            adId: ad.id,
          },
        });
      }
    });

    // עדכון מרכז המפה בהתאם למיקום המודעות
    if (this.mapMarkers.length > 0) {
      this.updateMapCenter();
    }
  }

  // פונקציה להמרת כתובת לקואורדינטות (דוגמה בסיסית)
  private getCoordinatesForAddress(
    city: string,
    neighborhood: string
  ): google.maps.LatLngLiteral | null {
    // מפת קואורדינטות בסיסית לערים מרכזיות
    const cityCoordinates: { [key: string]: google.maps.LatLngLiteral } = {
      'תל אביב-יפו': { lat: 32.0853, lng: 34.7818 },
      'תל אביב': { lat: 32.0853, lng: 34.7818 },
      ירושלים: { lat: 31.7683, lng: 35.2137 },
      חיפה: { lat: 32.794, lng: 34.9896 },
      'באר שבע': { lat: 31.2518, lng: 34.7915 },
      נתניה: { lat: 32.3215, lng: 34.8532 },
      'פתח תקווה': { lat: 32.0878, lng: 34.8878 },
      אשדוד: { lat: 31.794, lng: 34.6506 },
      חולון: { lat: 32.0178, lng: 34.7804 },
      'רמת גן': { lat: 32.0719, lng: 34.8244 },
    };

    const baseCoords = cityCoordinates[city];
    if (!baseCoords) return null;

    // הוספת וריאציה קטנה בהתאם לשכונה (סימולציה)
    const variation = 0.01;
    return {
      lat: baseCoords.lat + (Math.random() - 0.5) * variation,
      lng: baseCoords.lng + (Math.random() - 0.5) * variation,
    };
  }

  // עדכון מרכז המפה בהתאם למיקום המודעות
  private updateMapCenter(): void {
    if (this.mapMarkers.length === 0) return;

    const avgLat =
      this.mapMarkers.reduce((sum, marker) => sum + marker.position.lat, 0) /
      this.mapMarkers.length;
    const avgLng =
      this.mapMarkers.reduce((sum, marker) => sum + marker.position.lng, 0) /
      this.mapMarkers.length;

    this.mapCenter = { lat: avgLat, lng: avgLng };
  }

  // פונקציה לטיפול בלחיצה על מסמן
  onMarkerClick(marker: MapMarker): void {
    console.log('Clicked marker:', marker.info);
    // כאן אפשר להוסיף לוגיקה לפתיחת פופ-אפ עם פרטי המודעה
  }

  // פונקציה לטראקינג מסמנים (לביצועים טובים יותר)
  trackByMarkerId(index: number, marker: MapMarker): string {
    return marker.info.adId;
  }

  // פונקציה לצפייה במודעה
  viewAd(adId: string): void {
    // ניווט לעמוד המודעה
    console.log('Navigating to ad:', adId);
    // this.router.navigate(['/ad', adId]); // אם יש לך ראוטר
  }

  // פונקציה להחזרת אפשרויות מסמן
  getMarkerOptions(): google.maps.MarkerOptions {
    return {
      draggable: false,
    };
  }
}
