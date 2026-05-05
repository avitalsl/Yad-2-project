import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SearchService } from '../../core/services/search.service';

interface MenuItem {
  id: string;
  title: string;
  cssClass?: string;
  items: MenuSubItem[];
}

interface MenuSubItem {
  title: string;
  iconName?: string;
  isEmpty?: boolean;
  route?: string;
}

@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrl: './header.component.scss',
    standalone: false
})
export class HeaderComponent implements OnInit {
  currentHoverIndex: number = -1;
  showSearchMenu: boolean = false;

  // Search menu properties
  searchLocation: string = '';
  selectedRentType: string = 'השכרה';
  selectedPropertyType: string = 'כל הסוגים';
  priceFrom: string = '';
  priceTo: string = '';

  propertyTypes = ['כל הסוגים', 'דירה', 'דירת גן', 'דופלקס', 'בית פרטי', 'פנטהאוס', 'סטודיו/לופט'];

  menuItems: MenuItem[] = [
    {
      id: 'nadlan',
      title: 'נדל״ן',
      cssClass: 'nadlan',
      items: [
        { title: 'דירות למכירה', route: '/not-found' },
        { title: 'דירות להשכרה', route: '/not-found' },
        { title: 'נדל״ןמסחרי', route: '/not-found' },
        { title: 'עסקים למכירה', route: '/not-found' },
        { title: '', isEmpty: true },
        { title: 'יד1 דירות חדשות', route: '/not-found', iconName: 'type-apartments' },
        { title: 'כונס נכסים', route: '/not-found', iconName: 'menu-gavel' },
        { title: 'הערכת שווי נכס', route: '/not-found', iconName: 'menu-grid-doc' },
        { title: 'מימון נדל״ן', route: '/not-found', iconName: 'menu-home' },
      ],
    },
    {
      id: 'vehicles',
      title: 'כלי רכב',
      cssClass: 'car',
      items: [
        { title: 'רכב פרטי', route: '/not-found' },
        { title: 'אופנועים וקטנועים', route: '/not-found' },
        { title: 'משאיות', route: '/not-found' },
        { title: 'קרוואנים', route: '/not-found' },
        { title: 'אוטובוסים', route: '/not-found' },
        { title: 'מסחרי', route: '/not-found' },
        { title: 'חלקי חילוף', route: '/not-found' },
        { title: 'ציוד וכלי עבודה', route: '/not-found' },
        { title: 'שירותי רכב', route: '/not-found' },
        { title: 'השכרת רכב', route: '/not-found' },
        { title: 'ביטוח רכב', route: '/not-found' },
        { title: 'מימון רכב', route: '/not-found', iconName: 'menu-grid-doc' },
      ],
    },
    {
      id: 'yad2',
      title: 'יד שנייה',
      cssClass: 'yad2',
      items: [
        { title: 'כל המוצרים', route: '/not-found' },
        { title: 'מוצרי חשמל', route: '/not-found' },
        { title: 'ריהוט', route: '/not-found' },
        { title: 'ספורט', route: '/not-found' },
        { title: 'סלולרי', route: '/not-found' },
        { title: 'לתינוק ולילד', route: '/not-found' },
        { title: 'הכל בחינם!', route: '/not-found' },
        { title: 'קונסולות משחק', route: '/not-found' },
        { title: 'מחשבים וציוד נלווה', route: '/not-found' },
        { title: 'לגינה', route: '/not-found' },
        { title: 'אופנה וטיפוח', route: '/not-found' },
      ],
    },
    {
      id: 'drushim',
      title: 'דרושים IL',
      cssClass: 'drushim',
      items: [
        { title: 'חיפוש עבודה', route: '/not-found' },
        { title: 'פרסום משרות', route: '/not-found' },
        { title: 'כתיבת קורות חיים', route: '/not-found' },
        { title: 'אודות החברות', route: '/not-found' },
        { title: 'דרושים הייטק', route: '/not-found' },
        { title: 'דרושים סטודנטים', route: '/not-found' },
        { title: 'מגזין הקריירה', route: '/not-found' },
        { title: 'כספים', route: '/not-found' },
        { title: 'מכירות', route: '/not-found' },
        { title: 'שירות לקוחות', route: '/not-found' },
        { title: 'אדמניסטרציה', route: '/not-found' },
        { title: 'מהנדסים', route: '/not-found' },
        { title: 'תחבורה', route: '/not-found' },
        { title: 'מסעדנות/תיירות', route: '/not-found' },
        { title: 'אבטחה', route: '/not-found' },
        { title: 'בריאות', route: '/not-found' },
        { title: 'בעלי מקצוע', route: '/not-found' },
        { title: 'הדרכה/הוראה', route: '/not-found' },
        { title: 'שיווק', route: '/not-found' },
        { title: 'לתחומים נוספים', route: '/not-found' },
      ],
    },
    {
      id: 'business',
      title: 'עסקים למכירה',
      items: [
        { title: 'בתי קפה ומסעדות', route: '/not-found' },
        { title: 'זכיינות', route: '/not-found' },
        { title: 'קווי חלוקה', route: '/not-found' },
        { title: 'הזדמנויות עסקיות', route: '/not-found' },
        { title: 'מינימרקטים וסופרמרקטים', route: '/not-found' },
        { title: 'קיוסקים ופיצוציות', route: '/not-found' },
        { title: 'לכל העסקים', route: '/not-found' },
      ],
    },
    {
      id: 'pets',
      title: 'חיות מחמד',
      items: [
        { title: 'כלבים', route: '/not-found' },
        { title: 'חתולים', route: '/not-found' },
        { title: 'תוכים ובעלי כנף', route: '/not-found' },
        { title: 'דגים', route: '/not-found' },
        { title: 'זוחלים', route: '/not-found' },
        { title: 'מכרסמים', route: '/not-found' },
        { title: 'סוסים', route: '/not-found' },
        { title: 'תרנגולים', route: '/not-found' },
        { title: 'חיות משק', route: '/not-found' },
        { title: 'חמוסים', route: '/not-found' },
      ],
    },
    {
      id: 'professionals',
      title: 'בעלי מקצוע',
      items: [
        { title: 'מכוני בדיקה ורישוי לרכב', route: '/not-found' },
        { title: 'רחיצת רכב', route: '/not-found' },
        { title: 'חומרי בניין', route: '/not-found' },
        { title: 'אינסטלטורים', route: '/not-found' },
        { title: 'חשמלאים', route: '/not-found' },
        { title: 'שמאי מקרקעין', route: '/not-found' },
        { title: 'שיפוצים', route: '/not-found' },
        { title: 'הובלות', route: '/not-found' },
        { title: 'רהיטים', route: '/not-found' },
        { title: 'חברות ניקיון ואחזקה', route: '/not-found' },
        { title: 'לכל בעלי המקצוע', route: '/not-found' },
      ],
    },
  ];

  constructor(
    private router: Router,
    private searchService: SearchService
  ) {}

  ngOnInit(): void {}

  showHiddenList(index: number): void {
    this.currentHoverIndex = index;
  }

  hideHiddenList(_index: number): void {
    this.currentHoverIndex = -1;
  }

  toggleSearchMenu() {
    this.showSearchMenu = !this.showSearchMenu;
  }

  closeSearchMenu() {
    this.showSearchMenu = false;
  }

  selectRentType(type: string) {
    this.selectedRentType = type;
  }

  selectPropertyType(type: string) {
    this.selectedPropertyType = type;
  }

  performSearch() {
    const types = this.selectedPropertyType === 'כל הסוגים' ? [] : [this.selectedPropertyType];
    const priceRange = {
      min: this.priceFrom ? parseInt(this.priceFrom) : undefined,
      max: this.priceTo ? parseInt(this.priceTo) : undefined,
    };

    console.log('Performing search with params:', {
      types,
      priceRange,
      selectedRooms: [],
      selectedConditions: [],
      freeSearchText: this.searchLocation,
    });

    this.searchService.filterApartmentsByCriteria(types, priceRange, [], [], this.searchLocation);

    this.closeSearchMenu();
    this.router.navigate(['/search-results']);
  }

  navigateToLogin(): void {
    this.router.navigate(['/login-page']);
  }
}
