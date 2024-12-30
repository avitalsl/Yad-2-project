import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-add',
  templateUrl: './create-add.component.html',
  styleUrl: './create-add.component.scss'
})
export class CreateAddComponent implements OnInit {
  currentStep: number = 2
  form!: FormGroup
  isModalOpen: boolean = false;
  directions: number[] = [4, 3, 2, 1]
  activeDirection: number = 1
  views: number[] = [4, 3, 2, 1]
  activeView: number = 1
  isDropdownOpen: boolean = false;
  selectedOption: { value: string; label: string } | null = null;

  options = [
    { value: 'apartment', label: 'דירה' },
    { value: 'penthouse', label: 'פנטהאוז' },
    { value: 'house', label: 'בית פרטי' },
    { value: 'commercial', label: 'מסחרי' },
  ];

  constructor() { }

  ngOnInit(): void {
    this.form = new FormGroup({
      location: new FormControl('', Validators.required),
      street: new FormControl(''),
      houseNumber: new FormControl(''),
      floor: new FormControl('', Validators.required),
      totalFloors: new FormControl('', Validators.required),
      onPillars: new FormControl(false),
      neighborhood: new FormControl({ value: '', disabled: true }),
      area: new FormControl({ value: '', disabled: true }),
      type: new FormControl('', Validators.required),
      condition: new FormControl('', Validators.required),
      /* directions: new FormControl([]),
      view: new FormControl([]), */
      rearProperty: new FormControl(false),
      updates: new FormControl(false)
    })
  }

  openModal(): void {
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  setActiveDirection(direction: number): void {
    this.activeDirection = direction
  }

  setActiveView(view: number): void {
    this.activeView = view
  }

  closeStep(step: number) {
    this.currentStep = step;
  }

  openStep(step: number) {
    this.currentStep = step
  }

  handleSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched()
      return;
    }
    this.openStep(3)
  
  }

  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  selectOption(option: { value: string; label: string }): void {
    this.selectedOption = option;
    this.isDropdownOpen = false;
    this.form.get('type')?.setValue(option.value); // Update hidden select value
  }
  
}
