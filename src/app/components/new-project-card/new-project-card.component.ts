import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Ad } from '../../models/ad.model';

@Component({
  selector: 'app-new-project-card',
  templateUrl: './new-project-card.component.html',
  styleUrl: './new-project-card.component.scss'
})
export class NewProjectCardComponent {
  @Input() property!: Ad;
  @Input() isFavorite: boolean = false;
  @Output() favorite = new EventEmitter<Ad>();

  toggleFavorite() {
    this.isFavorite = !this.isFavorite;
    this.favorite.emit(this.property);
  }
}
