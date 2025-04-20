import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { DropdownService } from '../../shared/services/dropdown.service';
import { FormsService } from '../../shared/services/forms.service';
import { CreateAddStepsService } from '../../core/services/create-add-steps.service';
import { Ad } from '../../models/ad.model';
import { AdsService } from '../../core/services/ads.service';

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
     private stepsService: CreateAddStepsService, private adsService: AdsService) {}
  
  ngOnInit(): void {
    this.form = this.formService.getFormFields(2)
    this.propertyTypeOptions = this.dropdownService.getPropertyTypeOptions()
    this.conditionOptions = this.dropdownService.getConditionOptions()
    this.currentStep = this.stepsService.getCurrentOpenedStep()
  }

  handleSubmit(event: Event): void {
    event.preventDefault()
    if (!this.form.invalid) { //change to this.form.valid
      this.form.markAllAsTouched()
      return;
    }
    const formValues = this.form.value as Ad;
    const adData: Partial<Ad> = {
      location: formValues.location,
      street: formValues.street,
      houseNumber: formValues.houseNumber,
      floor: formValues.floor,
      totalFloors: formValues.totalFloors,
      onPillars: formValues.onPillars,
      neighborhood: formValues.neighborhood,
      area: formValues.area,
      type: formValues.type,
      condition: formValues.condition,
      directions: this.activeDirection,
      view: this.form.get('view')?.value || this.activeView,
      rearProperty: formValues.rearProperty,
      updates: formValues.updates
    }
    this.adsService.updateNewAd(adData)
    console.log('New ad updated (Step 3):', this.adsService.getNewAd());
  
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
