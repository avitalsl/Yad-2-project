import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { SearchService } from '../../services/search.service';

interface MenuItem {
  id: string;
  title: string;
  cssClass?: string;
  items: MenuSubItem[];
}

interface MenuSubItem {
  title: string;
  icon?: string;
  isEmpty?: boolean;
  route?: string;
}

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit{
  currentHoverIndex: number = -1;
  showSearchMenu: boolean = false;
  
  // Search menu properties
  searchLocation: string = '';
  selectedRentType: string = 'השכרה';
  selectedPropertyType: string = 'כל הסוגים';
  priceFrom: string = '';
  priceTo: string = '';
  
  propertyTypes = [
    'כל הסוגים',
    'דירה',
    'דירת גן',
    'דופלקס',
    'בית פרטי',
    'פנטהאוס',
    'סטודיו/לופט'
  ];
  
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
        { 
          title: 'יד1 דירות חדשות',
          route: '/not-found',
          icon: '<svg width="1.1em" height="1.1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="icon"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.2 4.31v16.11h2v-3.5a1 1 0 011-1h4a1 1 0 011 1v3.5h2V3.54l-10 .77zm6.5 13.11h-3v3h3v-3zm-6.5 4.5h17V10.787a1 1 0 00-.858-.99L15.7 9.135V3a1 1 0 00-1.076-.997l-11 .846a1 1 0 00-.924.997V21.92h1.5zm11.5-1.5v-9.77l4 .571v9.2h-4zM6.2 11.5a.5.5 0 01.5-.5h.5a.5.5 0 01.5.5v2a.5.5 0 01-.5.5h-.5a.5.5 0 01-.5-.5v-2zm.5-5.58a.5.5 0 00-.5.5v2a.5.5 0 00.5.5h.5a.5.5 0 00.5-.5v-2a.5.5 0 00-.5-.5h-.5zm4 5.58a.5.5 0 01.5-.5h.5a.5.5 0 01.5.5v2a.5.5 0 01-.5.5h-.5a.5.5 0 01-.5-.5v-2zm.5-5.58a.5.5 0 00-.5.5v2a.5.5 0 00.5.5h.5a.5.5 0 00.5-.5v-2a.5.5 0 00-.5-.5h-.5z" fill="currentColor"></path></svg>'
        },
        {
          title: 'כונס נכסים',
          route: '/not-found',
          icon: '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="icon"><path fill-rule="evenodd" clip-rule="evenodd" d="M3.703 11.267a.25.25 0 01.024-.397L6.5 9.014a6.75 6.75 0 002.434-2.909l1.081-2.476a.25.25 0 01.393-.09l5.054 4.353a.25.25 0 01.027.351l-1.201 1.425a1.75 1.75 0 00.304 2.54l5.213 3.82a.25.25 0 01.053.351l-1.246 1.662a.25.25 0 01-.352.048l-5.43-4.153a1.75 1.75 0 00-2.365.221L9.144 15.63a.25.25 0 01-.35.022l-5.091-4.385zm-.81-1.645a1.75 1.75 0 00-.17 2.781l5.093 4.386a1.75 1.75 0 002.443-.157l1.322-1.471a.25.25 0 01.338-.032l5.43 4.153a1.75 1.75 0 002.463-.34l1.246-1.662a1.75 1.75 0 00-.366-2.462l-5.214-3.819a.25.25 0 01-.044-.363l1.202-1.425a1.75 1.75 0 00-.196-2.454l-5.054-4.353a1.75 1.75 0 00-2.745.625L7.559 5.505a5.25 5.25 0 01-1.893 2.263L2.893 9.622zm1.143 8.497a1 1 0 100 2h7.014a1 1 0 100-2H4.036z" fill="currentColor"></path></svg>'
        },
        {
          title: 'הערכת שווי נכס',
          route: '/not-found',
          icon: '<svg width="1.1em" height="1.1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="icon"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.75 20c0 .414.336.75.75.75h13a.75.75 0 00.75-.75V4a.75.75 0 00-.75-.75h-13a.75.75 0 00-.75.75v16zm1.5-.75V4.75h11.5v14.5H6.25zM8 9.8a.3.3 0 01.3-.3h1.4a.3.3 0 01.3.3v1.4a.3.3 0 01-.3.3H8.3a.3.3 0 01-.3-.3V9.8zm.3-3.3a.3.3 0 00-.3.3v1.4a.3.3 0 00.3.3h7.4a.3.3 0 00.3-.3V6.8a.3.3 0 00-.3-.3H8.3zM11 9.8a.3.3 0 01.3-.3h1.4a.3.3 0 01.3.3v1.4a.3.3 0 01-.3.3h-1.4a.3.3 0 01-.3-.3V9.8zm3.3-.3a.3.3 0 00-.3.3v1.4a.3.3 0 00.3.3h1.4a.3.3 0 00.3-.3V9.8a.3.3 0 00-.3-.3h-1.4zM8 12.8a.3.3 0 01.3-.3h1.4a.3.3 0 01.3.3v1.4a.3.3 0 01-.3.3H8.3a.3.3 0 01-.3-.3v-1.4zm3.3-.3a.3.3 0 00-.3.3v1.4a.3.3 0 00.3.3h1.4a.3.3 0 00.3-.3v-1.4a.3.3 0 00-.3-.3h-1.4zm2.7.3a.3.3 0 01.3-.3h1.4a.3.3 0 01.3.3v1.4a.3.3 0 01-.3.3h-1.4a.3.3 0 01-.3-.3v-1.4zm-5.7 2.7a.3.3 0 00-.3.3v1.4a.3.3 0 00.3.3h1.4a.3.3 0 00.3-.3v-1.4a.3.3 0 00-.3-.3H8.3zm2.7.3a.3.3 0 01.3-.3h1.4a.3.3 0 01.3.3v1.4a.3.3 0 01-.3.3h-1.4a.3.3 0 01-.3-.3v-1.4zm3.3-.3a.3.3 0 00-.3.3v1.4a.3.3 0 00.3.3h1.4a.3.3 0 00.3-.3v-1.4a.3.3 0 00-.3-.3h-1.4z" fill="currentColor"></path></svg>'
        },
        {
          title: 'מימון נדל״ן',
          route: '/not-found',
          icon: '<svg width="1.1em" height="1.1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="icon"><path d="M12 4c.53 0 1.061.195 1.478.585l.035.034 7.261 7.1a.736.736 0 01.17.814.72.72 0 01-.652.464h-2.111v6.259a.745.745 0 01-.61.733l-.033.005-.095.006h-3.101a.745.745 0 01-.737-.713v-.031l-.001-3.907h-3.052v3.907a.745.745 0 01-.611.733l-.032.005-.096.006H6.478a.744.744 0 01-.737-.713v-6.29H3.73a.72.72 0 01-.652-.464.736.736 0 01.17-.814l7.261-7.1c.035-.034.035-.034.035-.034C10.939 4.195 11.47 4 12 4zm0 1.5c-.265 0-.53.097-.739.293L4.596 12.5h1.626c.411 0 .744.333.744.744v6.012h2.612v-3.907c0-.41.334-.744.744-.744h4.536c.41 0 .744.334.744.744v3.907h2.612v-6.012c0-.411.333-.744.744-.744h1.626L13.74 5.793A1.24 1.24 0 0012 5.5z" fill="currentColor"></path></svg>'
        }
      ]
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
        {
          title: 'מימון רכב',
          route: '/not-found',
          icon: '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="icon"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.75 20c0 .414.336.75.75.75h13a.75.75 0 00.75-.75V4a.75.75 0 00-.75-.75h-13a.75.75 0 00-.75.75v16zm1.5-.75V4.75h11.5v14.5H6.25zM8 9.8a.3.3 0 01.3-.3h1.4a.3.3 0 01.3.3v1.4a.3.3 0 01-.3.3H8.3a.3.3 0 01-.3-.3V9.8zm.3-3.3a.3.3 0 00-.3.3v1.4a.3.3 0 00.3.3h7.4a.3.3 0 00.3-.3V6.8a.3.3 0 00-.3-.3H8.3zM11 9.8a.3.3 0 01.3-.3h1.4a.3.3 0 01.3.3v1.4a.3.3 0 01-.3.3h-1.4a.3.3 0 01-.3-.3V9.8zm3.3-.3a.3.3 0 00-.3.3v1.4a.3.3 0 00.3.3h1.4a.3.3 0 00.3-.3V9.8a.3.3 0 00-.3-.3h-1.4zM8 12.8a.3.3 0 01.3-.3h1.4a.3.3 0 01.3.3v1.4a.3.3 0 01-.3.3H8.3a.3.3 0 01-.3-.3v-1.4zm3.3-.3a.3.3 0 00-.3.3v1.4a.3.3 0 00.3.3h1.4a.3.3 0 00.3-.3v-1.4a.3.3 0 00-.3-.3h-1.4zm2.7.3a.3.3 0 01.3-.3h1.4a.3.3 0 01.3.3v1.4a.3.3 0 01-.3.3h-1.4a.3.3 0 01-.3-.3v-1.4zm-5.7 2.7a.3.3 0 00-.3.3v1.4a.3.3 0 00.3.3h1.4a.3.3 0 00.3-.3v-1.4a.3.3 0 00-.3-.3H8.3zm2.7.3a.3.3 0 01.3-.3h1.4a.3.3 0 01.3.3v1.4a.3.3 0 01-.3.3h-1.4a.3.3 0 01-.3-.3v-1.4zm3.3-.3a.3.3 0 00-.3.3v1.4a.3.3 0 00.3.3h1.4a.3.3 0 00.3-.3v-1.4a.3.3 0 00-.3-.3h-1.4z" fill="currentColor"></path></svg>'
        }
      ]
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
        { title: 'אופנה וטיפוח', route: '/not-found' }
      ]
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
        { title: 'לתחומים נוספים', route: '/not-found' }
      ]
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
        { title: 'לכל העסקים', route: '/not-found' }
      ]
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
        { title: 'חמוסים', route: '/not-found' }
      ]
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
        { title: 'לכל בעלי המקצוע', route: '/not-found' }
      ]
    }
  ];

  constructor(
    private router: Router, 
    private sanitizer: DomSanitizer,
    private searchService: SearchService
  ) {}
  
  ngOnInit(): void {
    
  }

  getSafeHtml(html: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }

  showHiddenList(index: number): void {
    this.currentHoverIndex = index;
  }

  hideHiddenList(index: number): void {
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
    // Convert our search parameters to the format expected by SearchService
    const types = this.selectedPropertyType === 'כל הסוגים' ? [] : [this.selectedPropertyType];
    const priceRange = {
      min: this.priceFrom ? parseInt(this.priceFrom) : undefined,
      max: this.priceTo ? parseInt(this.priceTo) : undefined
    };
    
    console.log('Performing search with params:', {
      types,
      priceRange,
      selectedRooms: [], // Empty for minimal search
      selectedConditions: [], // Empty for minimal search
      freeSearchText: this.searchLocation
    });
    
    // Use the SearchService to filter apartments with the same logic as the main search bar
    this.searchService.filterApartmentsByCriteria(
      types,
      priceRange,
      [], // selectedRooms - empty for minimal search
      [], // selectedConditions - empty for minimal search  
      this.searchLocation // freeSearchText
    );
    
    // Close the search menu and navigate to search results
    this.closeSearchMenu();
    this.router.navigate(['/search-results']);
  }

  navigateToLogin(): void {
    this.router.navigate(['/login-page']);
  }

}
