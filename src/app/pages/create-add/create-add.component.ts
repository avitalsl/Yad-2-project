import { Component, OnInit } from '@angular/core';
import {  FormGroup } from '@angular/forms';
import { DropdownService } from '../../services/dropdown.service';
import { FormsService } from '../../services/forms.service';

@Component({
  selector: 'app-create-add',
  templateUrl: './create-add.component.html',
  styleUrl: './create-add.component.scss'
})
export class CreateAddComponent implements OnInit {
  currentStep: number = 1
  form!: FormGroup
  isModalOpen: boolean = false;
  directions: number[] = [4, 3, 2, 1]
  activeDirection: number = 1
  views: number[] = [4, 3, 2, 1]
  activeView: number = 1
  isTypeDropdownOpen: boolean = false
  selectedType: { value: string; label: string } | null = null
  propertyTypeOptions: { value: string; label: string }[] = []
  isConditionDropdownOpen: boolean = false
  selectedCondition: { value: string; label: string } | null = null
  conditionOptions: { value: string; label: string }[] = []

  constructor(private dropdownService: DropdownService, private formService: FormsService) { }

  ngOnInit(): void {
    this.form = this.formService.getPropertyFormFields()
    this.propertyTypeOptions = this.dropdownService.getPropertyTypeOptions()
    this.conditionOptions = this.dropdownService.getConditionOptions()
    console.log('Form controls:', this.form.controls); // Log all form controls

  //   const typeControl = this.form.get('type');
  //   console.log('Type control:', typeControl); // Check if `type` exists and is correctly set up

  //   typeControl?.valueChanges.subscribe(() => {
  //   console.log('Touched:', typeControl?.touched);
  //   console.log('Valid:', typeControl?.valid);
  // });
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
      console.log('Marking all fields as touched');
      this.form.markAllAsTouched()
      return;
    }
    this.openStep(this.currentStep + 1)
  }

  toggleDropdown(field: 'type' | 'condition'): void {
    if (field === 'type') {
      this.isTypeDropdownOpen = !this.isTypeDropdownOpen;
      this.isConditionDropdownOpen = false;
    } else if (field === 'condition') {
      this.isConditionDropdownOpen = !this.isConditionDropdownOpen;
      this.isTypeDropdownOpen = false;
    }
  }

  selectDropdownOption(field: 'type' | 'condition', option: { value: string, label: string}): void {
    if (field === 'type') {
      this.selectedType = option;
      this.form.get('type')?.setValue(option.value)
      this.isTypeDropdownOpen = false;
    } else if (field === 'condition') {
      this.selectedCondition = option;
      this.form.get('condition')?.setValue(option.value)
      this.isConditionDropdownOpen = false;
     }
  }
  onPropertyTypeSelected(option: { value: string, label: string}): void {
    console.log('Property Type Selected:', option)
  }

  onConditionSelected(option: { value: string; label: string }): void {
    console.log('Selected Condition:', option);
  }

  onTypeSelected(option: {value: string, label: string}): void {
    console.log('Property Type Selected:', option);
    this.form.get('type')?.setValue(option.value)
  }
  
}
