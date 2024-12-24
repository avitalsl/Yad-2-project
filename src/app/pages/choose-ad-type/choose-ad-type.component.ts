import { Component } from '@angular/core';

@Component({
  selector: 'app-choose-ad-type',
  templateUrl: './choose-ad-type.component.html',
  styleUrl: './choose-ad-type.component.scss'
})
export class ChooseAdTypeComponent {
  hoveredIndex: number | null = null

  showButton(index: number): void {
    this.hoveredIndex = index
  }

  hideButton(): void {
    this.hoveredIndex = null
  }

}
