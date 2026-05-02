import { Component } from '@angular/core';

interface AdType {
  id: string;
  name: string;
  route: string;
  description: string;
  icon: string;
}

@Component({
    selector: 'app-choose-ad-type',
    templateUrl: './choose-ad-type.component.html',
    styleUrl: './choose-ad-type.component.scss',
    standalone: false
})
export class ChooseAdTypeComponent {
  hoveredIndex: number | null = null;

  adTypes: AdType[] = [
    {
      id: 'real-estate',
      name: 'נדל״ן',
      route: '/create-ad',
      description: 'מכירה, השכרה, מסחרי',
      icon: 'https://assets.yad2.co.il/personal/svg/subCategories_publish_icons/mainCategoriesIcons/newIcons/nadlan.svg',
    },
    {
      id: 'vehicles',
      name: 'כלי רכב',
      route: '/not-found',
      description: 'כלי רכב, דו גלגלי, כלי שיט, מיוחדים',
      icon: 'https://assets.yad2.co.il/personal/svg/subCategories_publish_icons/mainCategoriesIcons/newIcons/vehicle.svg',
    },
    {
      id: 'second-hand',
      name: 'יד שנייה',
      route: '/not-found',
      description: 'לבית לגינה ולמשרד, חשמלך, ספורט פנאי ושונות',
      icon: 'https://assets.yad2.co.il/personal/svg/subCategories_publish_icons/mainCategoriesIcons/newIcons/second_hand.svg',
    },
    {
      id: 'business-sale',
      name: 'עסקים למכירה',
      route: '/not-found',
      description: 'הייטק, בתי קפה וכו',
      icon: 'https://assets.yad2.co.il/personal/svg/subCategories_publish_icons/mainCategoriesIcons/newIcons/business.svg',
    },
    {
      id: 'professionals',
      name: 'בעלי מקצוע',
      route: '/not-found',
      description: 'הובלות, מוסכים, שיפוצים',
      icon: 'https://assets.yad2.co.il/personal/svg/subCategories_publish_icons/mainCategoriesIcons/newIcons/profession.svg',
    },
    {
      id: 'commercial-real-estate',
      name: 'נדל״ן מסחרי',
      route: '/not-found',
      description: 'מחסנים, קליניקות, משרדים',
      icon: 'https://assets.yad2.co.il/personal/svg/subCategories_publish_icons/mainCategoriesIcons/newIcons/commercial.svg',
    },
    {
      id: 'jobs',
      name: 'משרות',
      route: '/not-found',
      description: 'הצעות עבודה',
      icon: 'https://assets.yad2.co.il/personal/svg/subCategories_publish_icons/mainCategoriesIcons/newIcons/drushim_new.svg',
    },
  ];

  lastFiveAds = [
    { name: 'ריהוט', id: 'furniture' },
    { name: 'אופנה וטיפוח', id: 'fashion-beauty' },
    { name: 'חיות מחמד', id: 'pets' },
    { name: 'לתינוק ולילד', id: 'baby-kids' },
    { name: 'סלולר', id: 'mobile' },
  ];

  showButton(index: number): void {
    this.hoveredIndex = index;
  }

  hideButton(): void {
    this.hoveredIndex = null;
  }

  trackByAdType(index: number, adType: AdType): string {
    return adType.id;
  }

  trackByLastAd(index: number, ad: { name: string; id: string }): string {
    return ad.id;
  }
}
