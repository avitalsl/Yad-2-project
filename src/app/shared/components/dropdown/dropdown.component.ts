import {
  Component,
  DestroyRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  OnInit,
  forwardRef,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { DropdownService } from '../../services/dropdown.service';
import { DropdownOption } from '../../../models/dropdown-option.model';

@Component({
  selector: 'app-dropdown',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dropdown.component.html',
  styleUrl: './dropdown.component.scss',
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => DropdownComponent), multi: true },
  ],
})
export class DropdownComponent implements ControlValueAccessor, OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly dropdownService = inject(DropdownService);

  @Input() options: DropdownOption[] = [];
  @Input() placeholder: string = 'Select an option';
  @Input() selectedOption: DropdownOption | null = null;
  @Input() id: string = '';
  @Input() hasError?: boolean = false;
  @Output() optionSelected = new EventEmitter<DropdownOption>();
  @Output() selectedOptionChange = new EventEmitter<DropdownOption>();

  isOpen = false;

  private onChange: (value: string | null) => void = () => {};
  private onTouched: () => void = () => {};

  ngOnInit(): void {
    this.dropdownService.dropdownStateChange
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((id) => {
        if (id !== this.id) {
          this.isOpen = false;
        }
      });
  }

  toggleDropdown(): void {
    if (this.isOpen) {
      this.isOpen = false;
      this.dropdownService.closeOpenedDropdown();
    } else {
      this.isOpen = true;
      this.dropdownService.setOpenedDropdown(this.id);
    }
  }

  @HostListener('document:click', ['$event'])
  closeDropdown(event: Event): void {
    const target = event.target as HTMLElement;
    if (!this.isOpen || this.isDropdownElement(target)) {
      return;
    }
    this.isOpen = false;
    this.onTouched();
  }

  private isDropdownElement(target: HTMLElement): boolean {
    return target.closest('.dropdown-container') !== null;
  }

  selectOption(option: DropdownOption): void {
    this.selectedOption = option;
    this.isOpen = false;
    this.onChange(option.value);
    this.selectedOptionChange.emit(option);
    this.dropdownService.closeOpenedDropdown();
  }

  writeValue(value: string | null): void {
    const matchingOption = this.options.find((option) => option.value === value);
    this.selectedOption = matchingOption || null;
  }

  registerOnChange(fn: (value: string | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
}
