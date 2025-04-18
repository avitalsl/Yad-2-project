import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { SearchService } from '../../services/search.service';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss'
})
export class SearchBarComponent {
  hiddenDisplayedClass: string = ''
  selectedOptionToFilter: HTMLElement[] = []
  minPrice: string = ''
  maxPrice: string = ''
  sliderValue: number = 0
  roomOptions: string[] = ['1', '1.5', '2', '2.5', '3', '3.5', '4', '4.5', '5', '5.5', '6+']
  selectedRooms: string[] = []
  showAdditionalFiltersModal = false;

  constructor(private searchService: SearchService, private router: Router){}

  toggleRoomSelection(room: string) {
    const index = this.selectedRooms.indexOf(room);
    if (index === -1) {
      this.selectedRooms.push(room);
    } else {
      this.selectedRooms.splice(index, 1);
    }
    this.updateFilters();
  }

  isRoomSelected(room: string): boolean {
    return this.selectedRooms.includes(room);
  }

  resetRooms() {
    this.selectedRooms = [];
    this.updateFilters();
  }

  private updateFilters() {
    const priceRange = {
      min: this.minPrice ? parseInt(this.minPrice) : undefined,
      max: this.maxPrice ? parseInt(this.maxPrice) : undefined
    };
    this.searchService.filterApartmentsByCriteria(this.selectedOptionToFilter, priceRange, this.selectedRooms);
  }

  openHiddenElement(event: Event){
    this.hiddenDisplayedClass = (event.target as HTMLElement).classList[1]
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
    const element = event.target as HTMLElement
    if (!element) return
    const index = this.selectedOptionToFilter.indexOf(element)
    if (index === -1)
      this.addToSelectedList(element)
    else this.removeFromSelectedList(element, index)
  }

  onPriceInput(type: 'min' | 'max') {
    if (type === 'min') {
      this.minPrice = this.minPrice.replace(/[^0-9]/g, '')
      this.sliderValue = parseInt(this.minPrice) || 0
    } else {
      this.maxPrice = this.maxPrice.replace(/[^0-9]/g, '')
      this.sliderValue = parseInt(this.maxPrice) || 20000
    }
    this.updatePriceFilter();
  }

  onSliderChange() {
    if (this.sliderValue <= 10000) {
      this.minPrice = this.sliderValue.toString()
      this.maxPrice = ''
    } else {
      this.maxPrice = this.sliderValue.toString()
      this.minPrice = ''
    }
    this.updatePriceFilter();
  }

  private updatePriceFilter() {
    const priceRange = {
      min: this.minPrice ? parseInt(this.minPrice) : undefined,
      max: this.maxPrice ? parseInt(this.maxPrice) : undefined
    };
    this.searchService.filterApartmentsByCriteria(this.selectedOptionToFilter, priceRange);
  }

  addToSelectedList(element: HTMLElement){
    this.selectedOptionToFilter.push(element)
  }

  removeFromSelectedList(element: HTMLElement, index: number){
    this.selectedOptionToFilter.splice(index, 1)
  }

  isOptionSelected(element: HTMLElement) {
    return this.selectedOptionToFilter.includes(element);
  }

  resetSelected() {
    this.selectedOptionToFilter = [];
  }

  approveSelection() {
    this.hiddenDisplayedClass = '';
    this.searchService.filterApartmentsByCriteria(this.selectedOptionToFilter);
    this.selectedOptionToFilter = [];
    this.router.navigate(['/search-results']);
  }
}
