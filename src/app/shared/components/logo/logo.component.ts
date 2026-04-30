import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-logo',
  templateUrl: './logo.component.html',
  styleUrl: './logo.component.scss',
})
export class LogoComponent {
  @Input() routerLink?: string;
  @Input() cssClass: string = 'logo';
  @Input() alt: string = 'Logo';
  @Input() src: string = 'https://assets.yad2.co.il/common/logo-default.svg';
}
