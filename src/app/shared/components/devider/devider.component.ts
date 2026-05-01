import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-devider',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './devider.component.html',
  styleUrl: './devider.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeviderComponent {
  @Input() width: string = '100%';
}
