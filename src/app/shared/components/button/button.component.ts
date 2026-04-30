import { Component } from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
})
export class ButtonComponent {
  backgroundColor = 'primary';
  textColor = 'white';
  whith = '100px';
  height = '100px';
  constructor() {}
}
