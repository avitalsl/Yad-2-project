import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  HostListener,
  Input,
  Output,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalComponent {
  @Input() isOpen = false;
  @Input() title = '';
  @Input() showCloseButton = true;
  @Input() width = '500px';
  @Input() height = '650px';
  @Input() position: 'center' | 'top' = 'center';

  @Output() close = new EventEmitter<void>();
  @Output() approve = new EventEmitter<void>();
  @Output() reset = new EventEmitter<void>();

  @HostListener('document:keydown.escape')
  onEscapePress() {
    this.closeModal();
  }

  closeModal() {
    this.close.emit();
  }

  onOverlayClick(event: MouseEvent) {
    if ((event.target as HTMLElement).classList.contains('modal-overlay')) {
      this.closeModal();
    }
  }

  onReset() {
    this.reset.emit();
  }

  onApprove() {
    this.approve.emit();
  }

  stopPropagation(event: MouseEvent) {
    event.stopPropagation();
  }
}
