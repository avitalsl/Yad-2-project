import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { DropdownService } from '../../services/dropdown.service';
import { FormsService } from '../../services/forms.service';
import { CreateAddStepsService } from '../../services/create-add-steps.service';

@Component({
  selector: 'app-create-add-step2',
  templateUrl: './create-add-step2.component.html',
  styleUrl: './create-add-step2.component.scss'
})
export class CreateAddStep2Component {
  currentStep: number = 1
  form!: FormGroup
  isModalOpen: boolean = false;
  propertyTypeOptions: { value: string; label: string }[] = []
  selectedType: { value: string; label: string } | null = null
  conditionOptions: { value: string; label: string }[] = []
  selectedCondition: { value: string; label: string } | null = null
  directions: number[] = [4, 3, 2, 1]
  activeDirection: number = 1
  views: number[] = [4, 3, 2, 1]
  activeView: number = 1

  constructor(private dropdownService: DropdownService, private formService: FormsService, 
     private stepsService: CreateAddStepsService) {}
  
  ngOnInit(): void {
    this.form = this.formService.getPropertyFormFields()
    this.propertyTypeOptions = this.dropdownService.getPropertyTypeOptions()
    this.conditionOptions = this.dropdownService.getConditionOptions()
    this.currentStep = this.stepsService.getCurrentOpenedStep()
  }

  handleSubmit(event: Event): void {
    event.preventDefault()
    if (!this.form.invalid) {
      this.form.markAllAsTouched()
      return;
    }
    const formValues = this.form.value;

    this.stepsService.getNextStep()
  }

  openStep(step: number) {
    this.currentStep = step
  }

  openModal(): void {
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  onPropertyTypeSelected(option: { value: string, label: string}): void {
    console.log('Property Type Selected:', option)
  }

  onConditionSelected(option: { value: string; label: string }): void {
    console.log('Selected Condition:', option);
  }

  setActiveDirection(direction: number): void {
    this.activeDirection = direction
  }

  setActiveView(view: number): void {
    this.activeView = view
  }
}
