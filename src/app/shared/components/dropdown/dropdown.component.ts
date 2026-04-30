import {
  Component,
  Input,
  HostListener,
  Output,
  EventEmitter,
  forwardRef,
  OnInit,
  OnDestroy,
  SimpleChanges,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { DropdownService } from '../../services/dropdown.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-dropdown',
  templateUrl: './dropdown.component.html',
  styleUrl: './dropdown.component.scss',
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => DropdownComponent), multi: true },
  ],
})
export class DropdownComponent implements ControlValueAccessor, OnInit, OnDestroy {
  @Input() options: { value: string; label: string }[] = [];
  @Input() placeholder: string = 'Select an option';
  @Input() selectedOption: { value: string; label: string } | null = null;
  @Input() id: string = '';
  @Input() hasError?: boolean = false;
  @Output() optionSelected = new EventEmitter<{ value: string; label: string }>();
  @Output() selectedOptionChange = new EventEmitter<{ value: string; label: string }>();

  isOpen = false;

  private onChange = (value: any) => {};
  private onTouched = (value: any) => {};
  private subscription!: Subscription;

  constructor(private dropdownService: DropdownService) {}

  ngOnInit(): void {
    this.subscription = this.dropdownService.dropdownStateChange.subscribe((id) => {
      if (id !== this.id) {
        this.isOpen = false;
      }
    });
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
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
    this.onTouched(this.selectedOption?.value);
  }

  private isDropdownElement(target: HTMLElement): boolean {
    return target.closest('.dropdown-container') !== null;
  }

  selectOption(option: { value: string; label: string }): void {
    this.selectedOption = option;
    this.isOpen = false;
    this.onChange(option.value);
    this.selectedOptionChange.emit(option);
    this.dropdownService.closeOpenedDropdown();
  }

  writeValue(value: any): void {
    const matchingOption = this.options.find((option) => option.value === value);
    this.selectedOption = matchingOption || null;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
}
