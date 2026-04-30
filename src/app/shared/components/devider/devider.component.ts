import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-devider',
  templateUrl: './devider.component.html',
  styleUrl: './devider.component.scss',
})
export class DeviderComponent {
  @Input() width: string = '100%';
}
