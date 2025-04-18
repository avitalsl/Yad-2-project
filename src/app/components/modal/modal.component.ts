import { Component, Input, Output, EventEmitter, HostListener } from '@angular/core';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss'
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

  stopPropagation(event: MouseEvent) {
    event.stopPropagation();
  }

  onApprove() {
    this.approve.emit();
  }

  onReset() {
    this.reset.emit();
  }
}
