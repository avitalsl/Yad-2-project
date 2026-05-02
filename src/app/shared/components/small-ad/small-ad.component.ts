import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Ad } from '../../../models/ad.model';

@Component({
  selector: 'app-small-ad',
  standalone: true,
  templateUrl: './small-ad.component.html',
  styleUrl: './small-ad.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SmallAdComponent {
  @Input() ad: Ad | undefined;
}
