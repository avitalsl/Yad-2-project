import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-logo',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './logo.component.html',
  styleUrl: './logo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LogoComponent {
  @Input() routerLink?: string;
  @Input() cssClass: string = 'logo';
  @Input() alt: string = 'Logo';
  @Input() src: string = 'https://assets.yad2.co.il/common/logo-default.svg';
}
