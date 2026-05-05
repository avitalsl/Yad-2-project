import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-icon',
  standalone: true,
  template: `
    <svg
      [attr.width]="size"
      [attr.height]="size"
      [attr.aria-hidden]="ariaLabel ? null : true"
      [attr.role]="ariaLabel ? 'img' : null"
      [attr.aria-label]="ariaLabel"
      focusable="false"
    >
      <use [attr.href]="'/assets/icons.svg#' + name"></use>
    </svg>
  `,
  styles: [
    `:host { display: inline-flex; line-height: 0; color: inherit; }`,
    `svg { fill: currentColor; }`,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconComponent {
  @Input({ required: true }) name!: string;
  @Input() size: number | string = '1em';
  @Input() ariaLabel?: string;
}
