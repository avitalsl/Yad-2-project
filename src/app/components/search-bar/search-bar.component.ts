import { Component, HostListener, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { SearchService } from '../../services/search.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.scss']
})
export class SearchBarComponent implements OnInit, OnDestroy {
  selectedFeatures: string[] = [];
  selectedConditions: string[] = [];

  // Floor range
  floorRange = this.searchService.getFloorRange();
  sizeRange = this.searchService.getSizeRange();
  builtRange = this.searchService.getBuiltRange();

  // Entry date and immediate entry
  entryDate = this.searchService.getEntryDate();
  immediateEntry = this.searchService.getImmediateEntry();

  // Free search text
  freeSearchText = this.searchService.getFreeSearchText();

  // Error handling
  searchError: string | null = null;
  private subscriptions: Subscription[] = [];

  constructor(private searchService: SearchService, private router: Router) {}
  hiddenDisplayedClass: string = ''
  selectedOptionToFilter: string[] = []
  minPrice: string = ''
  maxPrice: string = ''
  
  // Price slider properties
  sliderValue: number = 0
  minPriceValue: number = 0
  maxPriceValue: number = 20000
  minPricePercent: number = 0
  maxPricePercent: number = 100
  
  roomOptions: string[] = ['1', '1.5', '2', '2.5', '3', '3.5', '4', '4.5', '5', '5.5', '6+']
  selectedRooms: string[] = []
  showAdditionalFiltersModal = false;
  // Dynamic header labels
  selectedRentLabel: string = 'השכרה';
  selectedPriceLabel: string = '';
  selectedRoomsLabel: string = 'חדרים';

  // Lookup for property type IDs to display labels
  typeMap: Record<string, string> = {
    typeOption1: 'הכל',
    typeOption2: 'דירה',
    typeOption3: 'דירת גן',
    typeOption4: 'גג/פנטהאוז',
    typeOption5: 'דופלקס',
    typeOption6: 'תיירות ונופש',
    typeOption7: 'מרתף/פרטר',
    typeOption8: 'טריפלקס',
    typeOption9: 'יחידת דיור',
    typeOption10: 'החלפת דירות',
    typeOption11: 'סאבלט',
    typeOption12: 'סטודיו/לופט',
    typeOption13: 'הכל',
    typeOption14: 'בית פרטי/קוטג׳',
    typeOption15: 'דו משפחתי',
    typeOption16: 'משק חקלאי/נחלה',
    typeOption17: 'משק עזר',
    typeOption18: 'מגרשים',
    typeOption19: 'דיור מוגן',
    typeOption20: 'בניין מגורים',
    typeOption21: 'מחסן',
    typeOption22: 'חניה',
    typeOption23: 'קב׳ רכישה/זכות לנכס',
    typeOption24: 'כללי'
  };

  // Computed header for property type dropdown
  get typeLabel(): string {
    return this.selectedOptionToFilter.length
      ? (this.typeMap[this.selectedOptionToFilter[0]] || this.selectedOptionToFilter[0])
      : 'סוג הנכס';
  }

  ngOnInit() {
    // Initialize ranges with updated default values
    this.floorRange = this.searchService.getFloorRange();
    this.sizeRange = this.searchService.getSizeRange();
    this.builtRange = this.searchService.getBuiltRange();

    // Subscribe to search features
    const featuresSubscription = this.searchService.selectedPropertyFeatures$.subscribe(
      features => this.selectedFeatures = features
    );
    this.subscriptions.push(featuresSubscription);

    // Subscribe to search conditions
    const conditionsSubscription = this.searchService.selectedPropertyConditions$.subscribe(
      conditions => this.selectedConditions = conditions
    );
    this.subscriptions.push(conditionsSubscription);

    // Subscribe to search errors
    const errorSubscription = this.searchService.searchError$.subscribe(
      error => {
        this.searchError = error;
        if (error) {
          console.warn('Search error:', error);
          // Auto-clear error after 5 seconds
          setTimeout(() => this.searchError = null, 5000);
        }
      }
    );
    this.subscriptions.push(errorSubscription);
    
    // Initialize selectedOptionToFilter from the service
    this.selectedOptionToFilter = this.searchService.getSelectedPropertyTypes();
  }

  ngOnDestroy() {
    // Clean up all subscriptions
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  toggleFeature(feature: string) {
    this.searchService.togglePropertyFeature(feature);
  }

  resetFilters() {
    // Reset service state
    this.searchService.resetAllFilters();
    
    // Reset component local state with updated default values
    this.selectedFeatures = [];
    this.selectedConditions = [];
    this.floorRange = this.searchService.getFloorRange();
    this.sizeRange = this.searchService.getSizeRange();
    this.builtRange = this.searchService.getBuiltRange();
    this.entryDate = this.searchService.getEntryDate();
    this.immediateEntry = this.searchService.getImmediateEntry();
    this.freeSearchText = this.searchService.getFreeSearchText();
    this.minPrice = '';
    this.maxPrice = '';
    this.selectedRooms = [];
    this.sliderValue = 0;
    // Reset dynamic header labels
    this.selectedRentLabel = 'השכרה';
    this.selectedPriceLabel = '';
    this.selectedRoomsLabel = 'חדרים';
    this.selectedOptionToFilter = [];
    
    // Clear any errors
    this.searchError = null;
  }

  applyFilters() {
    // Close the modal
    this.showAdditionalFiltersModal = false;
  }

  isFeatureSelected(feature: string): boolean {
    return this.selectedFeatures.includes(feature);
  }

  toggleCondition(condition: string) {
    this.searchService.togglePropertyCondition(condition);
  }

  isConditionSelected(condition: string): boolean {
    return this.selectedConditions.includes(condition);
  }

  onFloorFromChange(value: number) {
    if (value >= 0 && value <= 100) {
      this.floorRange.from = value;
      this.searchService.updateFloorRange(this.floorRange);
    }
  }

  onFloorToChange(value: number) {
    if (value >= 0 && value <= 100 && value >= this.floorRange.from) {
      this.floorRange.to = value;
      this.searchService.updateFloorRange(this.floorRange);
    }
  }

  onSizeFromChange(value: number) {
    if (value >= 0 && value <= 1000) {
      this.sizeRange.from = value;
      this.searchService.updateSizeRange(this.sizeRange);
    }
  }

  onSizeToChange(value: number) {
    if (value >= 0 && value <= 1000 && value >= this.sizeRange.from) {
      this.sizeRange.to = value;
      this.searchService.updateSizeRange(this.sizeRange);
    }
  }

  onBuiltFromChange(value: number) {
    const currentYear = new Date().getFullYear();
    if (value >= 1800 && value <= currentYear) {
      this.builtRange.from = value;
      this.searchService.updateBuiltRange(this.builtRange);
    }
  }

  onBuiltToChange(value: number) {
    const currentYear = new Date().getFullYear();
    if (value >= 1800 && value <= currentYear && value >= this.builtRange.from) {
      this.builtRange.to = value;
      this.searchService.updateBuiltRange(this.builtRange);
    }
  }

  onEntryDateChange(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.entryDate = value;
    this.searchService.updateEntryDate(value);
  }

  onImmediateEntryChange(event: Event) {
    const value = (event.target as HTMLInputElement).checked;
    this.immediateEntry = value;
    this.searchService.updateImmediateEntry(value);
  }

  onFreeSearchChange(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.freeSearchText = value;
    this.searchService.updateFreeSearchText(value);
  }

  toggleRoomSelection(room: string) {
    const index = this.selectedRooms.indexOf(room);
    if (index === -1) {
      this.selectedRooms.push(room);
    } else {
      this.selectedRooms.splice(index, 1);
    }
    this.selectedRoomsLabel = this.selectedRooms.length ? this.selectedRooms[0] : 'חדרים';
  }

  isRoomSelected(room: string): boolean {
    return this.selectedRooms.includes(room);
  }

  resetRooms() {
    this.selectedRooms = [];
  }

  private updateFilters() {
    const priceRange = {
      min: this.minPrice ? parseInt(this.minPrice) : undefined,
      max: this.maxPrice ? parseInt(this.maxPrice) : undefined
    };
    const types = this.selectedOptionToFilter.map(id => this.typeMap[id] || id);
    console.log('SearchBarComponent.updateFilters() called with filters:', {
      types,
      priceRange,
      selectedRooms: this.selectedRooms,
      selectedConditions: this.selectedConditions,
      freeSearchText: this.freeSearchText
    });
    this.searchService.filterApartmentsByCriteria(
      types,
      priceRange,
      this.selectedRooms,
      this.selectedConditions,
      this.freeSearchText
    );
  }

  openHiddenElement(event: Event){
    this.hiddenDisplayedClass = (event.currentTarget as HTMLElement).classList[1]
    event.stopPropagation();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    if (this.hiddenDisplayedClass === '') return
    const targetElement = event.target as HTMLElement;
    if (targetElement.classList.length < 2) 
      this.hiddenDisplayedClass = ''
    if (!((targetElement.classList[1]) === this.hiddenDisplayedClass)) 
      this.hiddenDisplayedClass = ''
  }

  stopPropagation(event: Event) {
    event.stopPropagation();
  }

  onOptionClick(event: Event) {
    const id = (event.currentTarget as HTMLElement).id;
    const index = this.selectedOptionToFilter.indexOf(id);
    if (index === -1) {
      this.selectedOptionToFilter.push(id);
      this.searchService.addPropertyType(id);
    } else {
      this.selectedOptionToFilter.splice(index, 1);
      this.searchService.removePropertyType(id);
    }
  }

  onPriceInput(type: 'min' | 'max') {
    if (type === 'min') {
      // Remove non-numeric characters
      this.minPrice = this.minPrice.replace(/[^0-9]/g, '')
      const minValue = parseInt(this.minPrice) || 0
      
      // Update slider position
      this.minPriceValue = minValue
      this.minPricePercent = this.calculatePercent(minValue)
      
      // Ensure min doesn't exceed max
      if (minValue > this.maxPriceValue) {
        this.maxPrice = minValue.toString()
        this.maxPriceValue = minValue
        this.maxPricePercent = this.minPricePercent
      }
    } else {
      // Remove non-numeric characters
      this.maxPrice = this.maxPrice.replace(/[^0-9]/g, '')
      const maxValue = parseInt(this.maxPrice) || 20000
      
      // Update slider position
      this.maxPriceValue = maxValue
      this.maxPricePercent = this.calculatePercent(maxValue)
      
      // Ensure max isn't below min
      if (maxValue < this.minPriceValue) {
        this.minPrice = maxValue.toString()
        this.minPriceValue = maxValue
        this.minPricePercent = this.maxPricePercent
      }
    }
    this.updatePriceLabel();
  }
  
  // Calculate percentage position for slider (0-100)
  private calculatePercent(value: number): number {
    return Math.min(100, Math.max(0, (value / 20000) * 100));
  }
  
  // Handle minimum slider change
  onMinSliderChange() {
    // Update the text input
    this.minPrice = this.minPriceValue.toString();
    
    // Update percent for visual slider range
    this.minPricePercent = this.calculatePercent(this.minPriceValue);
    
    // Ensure min doesn't exceed max
    if (this.minPriceValue > this.maxPriceValue) {
      this.maxPriceValue = this.minPriceValue;
      this.maxPrice = this.minPriceValue.toString();
      this.maxPricePercent = this.minPricePercent;
    }
    
    this.updatePriceLabel();
  }
  
  // Handle maximum slider change
  onMaxSliderChange() {
    // Update the text input
    this.maxPrice = this.maxPriceValue.toString();
    
    // Update percent for visual slider range
    this.maxPricePercent = this.calculatePercent(this.maxPriceValue);
    
    // Ensure max isn't below min
    if (this.maxPriceValue < this.minPriceValue) {
      this.minPriceValue = this.maxPriceValue;
      this.minPrice = this.maxPriceValue.toString();
      this.minPricePercent = this.maxPricePercent;
    }
    
    this.updatePriceLabel();
  }
  
  // Legacy method - keep for compatibility
  onSliderChange() {
    // This method is no longer used but kept for backward compatibility
    this.onMinSliderChange();
  }

  /**
   * Clear search error manually
   */
  clearError() {
    this.searchError = null;
  }

  /**
   * Enhanced range validation with user feedback
   */

  /**
   * Handle rent/sale toggle and update header
   */
  selectRentOption(value: string, label: string): void {
    this.selectedRentLabel = label;
    this.hiddenDisplayedClass = '';
  }

  // Formats and sets the price header label
  private updatePriceLabel(): void {
    if (this.minPrice && this.maxPrice) {
      // Both min and max are set - show as a range
      this.selectedPriceLabel = `₪${this.minPrice} - ₪${this.maxPrice}`;
    } else if (this.minPrice) {
      // Only min is set - show as "from X"
      this.selectedPriceLabel = `מ-₪${this.minPrice}`;
    } else if (this.maxPrice) {
      // Only max is set - show as "up to X"
      this.selectedPriceLabel = `עד ₪${this.maxPrice}`;
    } else {
      // Nothing set
      this.selectedPriceLabel = '';
    }
  }
  
  // Reset price filter values
  resetPriceFilter(): void {
    this.minPrice = '';
    this.maxPrice = '';
    this.minPriceValue = 0;
    this.maxPriceValue = 20000;
    this.minPricePercent = 0;
    this.maxPricePercent = 100;
    this.selectedPriceLabel = '';
  }

  isOptionSelected(id: string) {
    return this.selectedOptionToFilter.includes(id);
  }

  resetSelected() {
    this.selectedOptionToFilter = [];
    this.searchService.updateSelectedPropertyTypes([]);
  }

  approveSelection() {
    this.hiddenDisplayedClass = '';
    this.updateFilters();
    this.router.navigate(['/search-results']);
  }
}
