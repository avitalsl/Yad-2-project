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

  constructor(private searchService: SearchService, private router: Router){}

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
