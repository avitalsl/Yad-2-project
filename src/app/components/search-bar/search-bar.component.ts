import { Component, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SearchService } from '../../services/search.service';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.scss']
})
export class SearchBarComponent implements OnInit {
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

  constructor(private searchService: SearchService, private router: Router) {}
  hiddenDisplayedClass: string = ''
  selectedOptionToFilter: string[] = []
  minPrice: string = ''
  maxPrice: string = ''
  sliderValue: number = 0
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
    // Initialize sliders to max values for RTL
    this.floorRange = this.searchService.getFloorRange();
    this.sizeRange = this.searchService.getSizeRange();

    this.searchService.selectedPropertyFeatures$.subscribe(
      features => this.selectedFeatures = features
    );
    this.searchService.selectedPropertyConditions$.subscribe(
      conditions => this.selectedConditions = conditions
    );
    
    // Initialize selectedOptionToFilter from the service
    this.selectedOptionToFilter = this.searchService.getSelectedPropertyTypes();
  }

  toggleFeature(feature: string) {
    this.searchService.togglePropertyFeature(feature);
  }

  resetFilters() {
    // Reset service state
    this.searchService.resetAllFilters();
    
    // Reset component local state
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
    this.floorRange.from = value;
    this.searchService.updateFloorRange(this.floorRange);
  }

  onFloorToChange(value: number) {
    this.floorRange.to = value;
    this.searchService.updateFloorRange(this.floorRange);
  }

  onSizeFromChange(value: number) {
    this.sizeRange.from = value;
    this.searchService.updateSizeRange(this.sizeRange);
  }

  onSizeToChange(value: number) {
    this.sizeRange.to = value;
    this.searchService.updateSizeRange(this.sizeRange);
  }

  onBuiltFromChange(value: number) {
    this.builtRange.from = value;
    this.searchService.updateBuiltRange(this.builtRange);
  }

  onBuiltToChange(value: number) {
    this.builtRange.to = value;
    this.searchService.updateBuiltRange(this.builtRange);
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
      this.minPrice = this.minPrice.replace(/[^0-9]/g, '')
      this.sliderValue = parseInt(this.minPrice) || 0
    } else {
      this.maxPrice = this.maxPrice.replace(/[^0-9]/g, '')
      this.sliderValue = parseInt(this.maxPrice) || 20000
    }
    this.updatePriceLabel();
  }

  onSliderChange() {
    if (this.sliderValue <= 10000) {
      this.minPrice = this.sliderValue.toString()
      this.maxPrice = ''
    } else {
      this.maxPrice = this.sliderValue.toString()
      this.minPrice = ''
    }
    this.updatePriceLabel();
  }

  // Handle rent/sale toggle and update header
  selectRentOption(value: string, label: string): void {
    this.selectedRentLabel = label;
    this.hiddenDisplayedClass = '';
  }

  // Formats and sets the price header label
  private updatePriceLabel(): void {
    const first = this.minPrice || this.maxPrice;
    this.selectedPriceLabel = first ? `${first}₪` : '';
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
