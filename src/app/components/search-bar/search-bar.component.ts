import { Component, DestroyRef, HostListener, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { SearchService } from '../../core/services/search.service';
import { FilterStateService } from '../../core/services/filter-state.service';
import {
  APARTMENT_TYPE_OPTIONS,
  ApartmentTypeOption,
  HOUSE_TYPE_OPTIONS,
  OTHER_TYPE_OPTIONS,
  PropertyTypeOption,
  ROOM_OPTIONS,
  TYPE_LABEL_MAP,
} from './search-bar.constants';

const MAX_PRICE = 20000;
const FLOOR_MAX = 100;
const SIZE_MAX = 1000;
const BUILT_MIN = 1800;

const defaultFloorRange = () => ({ from: 0, to: FLOOR_MAX });
const defaultSizeRange = () => ({ from: 0, to: SIZE_MAX });
const defaultBuiltRange = () => ({ from: BUILT_MIN, to: new Date().getFullYear() });

@Component({
    selector: 'app-search-bar',
    templateUrl: './search-bar.component.html',
    styleUrls: ['./search-bar.component.scss'],
    standalone: false
})
export class SearchBarComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);

  // Selection state — single source of truth (Sets)
  selectedFeaturesSet = new Set<string>();
  selectedConditionsSet = new Set<string>();
  selectedOptionsSet = new Set<string>();
  selectedRoomsSet = new Set<string>();

  // Range filters
  floorRange = defaultFloorRange();
  sizeRange = defaultSizeRange();
  builtRange = defaultBuiltRange();

  // Other filters
  entryDate = '';
  immediateEntry = false;
  freeSearchText = '';
  searchError: string | null = null;

  // Price slider state
  minPrice = '';
  maxPrice = '';
  minPriceValue = 0;
  maxPriceValue = MAX_PRICE;
  minPricePercent = 0;
  maxPricePercent = 100;

  // UI state
  hiddenDisplayedClass = '';
  showAdditionalFiltersModal = false;
  selectedRentLabel = 'השכרה';
  selectedPriceLabel = '';
  selectedRoomsLabel = 'חדרים';

  // Constants exposed to template
  readonly roomOptions = ROOM_OPTIONS;
  readonly houseTypeOptions = HOUSE_TYPE_OPTIONS;
  readonly otherTypeOptions = OTHER_TYPE_OPTIONS;
  readonly apartmentTypeOptions = APARTMENT_TYPE_OPTIONS;

  constructor(
    private searchService: SearchService,
    private filterState: FilterStateService,
    private router: Router
  ) {}

  get typeLabel(): string {
    if (this.selectedOptionsSet.size === 0) return 'סוג הנכס';
    const first = this.selectedOptionsSet.values().next().value as string;
    return TYPE_LABEL_MAP[first] || first;
  }

  ngOnInit(): void {
    this.updateSelectedRoomsLabel();

    this.filterState.selectedPropertyFeatures$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((features) => (this.selectedFeaturesSet = new Set(features)));

    this.filterState.selectedPropertyConditions$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((conditions) => (this.selectedConditionsSet = new Set(conditions)));

    this.filterState.selectedPropertyTypes$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((types) => (this.selectedOptionsSet = new Set(types)));

    this.searchService.searchError$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((error) => (this.searchError = error));
  }

  toggleFeature(feature: string): void {
    this.filterState.togglePropertyFeature(feature);
  }

  toggleCondition(condition: string): void {
    this.filterState.togglePropertyCondition(condition);
  }

  toggleRoomSelection(room: string): void {
    if (this.selectedRoomsSet.has(room)) {
      this.selectedRoomsSet.delete(room);
    } else {
      this.selectedRoomsSet.add(room);
    }
    this.updateSelectedRoomsLabel();
    this.triggerSearch();
  }

  isRoomSelected(room: string): boolean {
    return this.selectedRoomsSet.has(room);
  }

  isFeatureSelected(feature: string): boolean {
    return this.selectedFeaturesSet.has(feature);
  }

  isConditionSelected(condition: string): boolean {
    return this.selectedConditionsSet.has(condition);
  }

  isOptionSelected(id: string): boolean {
    return this.selectedOptionsSet.has(id);
  }

  resetSelected(): void {
    this.selectedFeaturesSet.clear();
    this.selectedConditionsSet.clear();
    this.selectedRoomsSet.clear();
    this.selectedOptionsSet.clear();
    this.updateSelectedRoomsLabel();
    this.searchService.resetAllFilters();
  }

  resetFilters(): void {
    this.searchService.resetAllFilters();
    this.selectedFeaturesSet.clear();
    this.selectedConditionsSet.clear();
    this.selectedRoomsSet.clear();
    this.selectedOptionsSet.clear();
    this.floorRange = defaultFloorRange();
    this.sizeRange = defaultSizeRange();
    this.builtRange = defaultBuiltRange();
    this.entryDate = '';
    this.immediateEntry = false;
    this.freeSearchText = '';
    this.resetPriceFilter();
    this.selectedRentLabel = 'השכרה';
    this.selectedRoomsLabel = 'חדרים';
    this.searchError = null;
  }

  applyFilters(): void {
    this.showAdditionalFiltersModal = false;
  }

  onFloorFromChange(value: number): void {
    if (value >= 0 && value <= FLOOR_MAX) {
      this.floorRange.from = value;
      this.filterState.updateFloorRange(this.floorRange);
    }
  }

  onFloorToChange(value: number): void {
    if (value >= 0 && value <= FLOOR_MAX && value >= this.floorRange.from) {
      this.floorRange.to = value;
      this.filterState.updateFloorRange(this.floorRange);
    }
  }

  onSizeFromChange(value: number): void {
    if (value >= 0 && value <= SIZE_MAX) {
      this.sizeRange.from = value;
      this.filterState.updateSizeRange(this.sizeRange);
    }
  }

  onSizeToChange(value: number): void {
    if (value >= 0 && value <= SIZE_MAX && value >= this.sizeRange.from) {
      this.sizeRange.to = value;
      this.filterState.updateSizeRange(this.sizeRange);
    }
  }

  onBuiltFromChange(value: number): void {
    if (value >= BUILT_MIN && value <= new Date().getFullYear()) {
      this.builtRange.from = value;
      this.filterState.updateBuiltRange(this.builtRange);
    }
  }

  onBuiltToChange(value: number): void {
    const currentYear = new Date().getFullYear();
    if (value >= BUILT_MIN && value <= currentYear && value >= this.builtRange.from) {
      this.builtRange.to = value;
      this.filterState.updateBuiltRange(this.builtRange);
    }
  }

  onEntryDateChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.entryDate = value;
    this.filterState.updateEntryDate(value);
  }

  onImmediateEntryChange(event: Event): void {
    const value = (event.target as HTMLInputElement).checked;
    this.immediateEntry = value;
    this.filterState.updateImmediateEntry(value);
  }

  onFreeSearchChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.freeSearchText = value;
    this.filterState.setFreeSearchText(value);
  }

  openHiddenElement(event: Event): void {
    this.hiddenDisplayedClass = (event.currentTarget as HTMLElement).classList[1];
    event.stopPropagation();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    if (this.hiddenDisplayedClass === '') return;
    const targetElement = event.target as HTMLElement;
    if (
      targetElement.classList.length < 2 ||
      targetElement.classList[1] !== this.hiddenDisplayedClass
    ) {
      this.hiddenDisplayedClass = '';
    }
  }

  stopPropagation(event: Event): void {
    event.stopPropagation();
  }

  onOptionClick(event: Event): void {
    const id = (event.currentTarget as HTMLElement).id;
    if (this.selectedOptionsSet.has(id)) {
      this.filterState.removePropertyType(id);
    } else {
      this.filterState.addPropertyType(id);
    }
  }

  onPriceInput(type: 'min' | 'max'): void {
    if (type === 'min') {
      this.minPrice = this.minPrice.replace(/[^0-9]/g, '');
      const minValue = parseInt(this.minPrice, 10) || 0;
      this.minPriceValue = minValue;
      this.minPricePercent = calculatePercent(minValue);
      if (minValue > this.maxPriceValue) {
        this.maxPrice = minValue.toString();
        this.maxPriceValue = minValue;
        this.maxPricePercent = this.minPricePercent;
      }
    } else {
      this.maxPrice = this.maxPrice.replace(/[^0-9]/g, '');
      const maxValue = parseInt(this.maxPrice, 10) || MAX_PRICE;
      this.maxPriceValue = maxValue;
      this.maxPricePercent = calculatePercent(maxValue);
      if (maxValue < this.minPriceValue) {
        this.minPrice = maxValue.toString();
        this.minPriceValue = maxValue;
        this.minPricePercent = this.maxPricePercent;
      }
    }
    this.updatePriceLabel();
  }

  onMinSliderChange(): void {
    this.minPrice = this.minPriceValue.toString();
    this.minPricePercent = calculatePercent(this.minPriceValue);
    if (this.minPriceValue > this.maxPriceValue) {
      this.maxPriceValue = this.minPriceValue;
      this.maxPrice = this.minPriceValue.toString();
      this.maxPricePercent = this.minPricePercent;
    }
    this.updatePriceLabel();
  }

  onMaxSliderChange(): void {
    this.maxPrice = this.maxPriceValue.toString();
    this.maxPricePercent = calculatePercent(this.maxPriceValue);
    if (this.maxPriceValue < this.minPriceValue) {
      this.minPriceValue = this.maxPriceValue;
      this.minPrice = this.maxPriceValue.toString();
      this.minPricePercent = this.maxPricePercent;
    }
    this.updatePriceLabel();
  }

  clearError(): void {
    this.searchError = null;
  }

  selectRentOption(_value: string, label: string): void {
    this.selectedRentLabel = label;
    this.hiddenDisplayedClass = '';
  }

  resetPriceFilter(): void {
    this.minPrice = '';
    this.maxPrice = '';
    this.minPriceValue = 0;
    this.maxPriceValue = MAX_PRICE;
    this.minPricePercent = 0;
    this.maxPricePercent = 100;
    this.selectedPriceLabel = '';
  }

  approveSelection(): void {
    this.hiddenDisplayedClass = '';
    this.runSearch();
    this.router.navigate(['/search-results']);
  }

  trackByRoom(_index: number, room: string): string {
    return room;
  }

  trackByApartmentType(_index: number, option: ApartmentTypeOption): string {
    return option.id;
  }

  trackByHouseType(_index: number, option: PropertyTypeOption): string {
    return option.id;
  }

  trackByOtherType(_index: number, option: PropertyTypeOption): string {
    return option.id;
  }

  trackByIndex(index: number, _item: unknown): number {
    return index;
  }

  private runSearch(): void {
    const priceRange = {
      min: this.minPrice ? parseInt(this.minPrice, 10) : undefined,
      max: this.maxPrice ? parseInt(this.maxPrice, 10) : undefined,
    };
    const types = [...this.selectedOptionsSet].map((id) => TYPE_LABEL_MAP[id] || id);
    this.searchService.filterApartmentsByCriteria(
      types,
      priceRange,
      [...this.selectedRoomsSet],
      [...this.selectedConditionsSet],
      this.freeSearchText
    );
  }

  private triggerSearch(): void {
    this.searchService.filterApartmentsByCriteria(
      this.filterState.getSelectedPropertyTypes(),
      undefined,
      [...this.selectedRoomsSet],
      this.filterState.getSelectedPropertyConditions(),
      this.filterState.getFreeSearchText()
    );
  }

  private updateSelectedRoomsLabel(): void {
    const size = this.selectedRoomsSet.size;
    if (size === 0) {
      this.selectedRoomsLabel = 'חדרים';
    } else if (size === 1) {
      this.selectedRoomsLabel = this.selectedRoomsSet.values().next().value as string;
    } else {
      this.selectedRoomsLabel = `${size} נבחרו`;
    }
  }

  private updatePriceLabel(): void {
    if (this.minPrice && this.maxPrice) {
      this.selectedPriceLabel = `₪${this.minPrice} - ₪${this.maxPrice}`;
    } else if (this.minPrice) {
      this.selectedPriceLabel = `מ-₪${this.minPrice}`;
    } else if (this.maxPrice) {
      this.selectedPriceLabel = `עד ₪${this.maxPrice}`;
    } else {
      this.selectedPriceLabel = '';
    }
  }
}

function calculatePercent(value: number): number {
  return Math.min(100, Math.max(0, (value / MAX_PRICE) * 100));
}
