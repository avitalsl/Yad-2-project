import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormGroup } from '@angular/forms';
import { DropdownService } from '../../../../shared/services/dropdown.service';
import { FormsService } from '../../../../shared/services/forms.service';
import { CreateAddStepsService } from '../../services/create-add-steps.service';
import { Ad } from '../../../../models/ad.model';
import { AdsService } from '../../../../core/services/ads.service';
import { DropdownOption } from '../../../../models/dropdown-option.model';

@Component({
    selector: 'app-step2',
    templateUrl: './step2.component.html',
    styleUrls: ['./step2.component.scss'],
    standalone: false
})
export class Step2Component implements OnInit {
  currentStep: number = 1;
  form!: FormGroup;
  isModalOpen: boolean = false;
  propertyTypeOptions: DropdownOption[] = [];
  selectedType: DropdownOption | null = null;
  conditionOptions: DropdownOption[] = [];
  selectedCondition: DropdownOption | null = null;
  directions: number[] = [4, 3, 2, 1];
  activeDirection: number = 1;
  views: number[] = [4, 3, 2, 1];
  activeView: number = 1;

  // Modal form fields data
  modalFields = [
    { id: 'modal-form-location', label: 'ישוב', placeholder: 'הקלדת ישוב' },
    { id: 'modal-form-street', label: 'רחוב', placeholder: 'רחוב' },
    { id: 'modal-form-house', label: 'בית', placeholder: 'בית' },
  ];

  // Main form fields data
  formFields = [
    {
      id: 'location',
      label: 'ישוב*',
      placeholder: 'איפה נמצא הנכס?',
      controlName: 'location',
      required: true,
      note: null,
      cssClass: 'form-field-location',
    },
    {
      id: 'street',
      label: 'רחוב*',
      placeholder: 'הכנס שם הרחוב',
      controlName: 'street',
      required: true,
      note: 'לא ניתן יהיה לעדכן את שם הרחוב לאחר פרסום המודעה',
      cssClass: 'form-field-street',
    },
    {
      id: 'house-number',
      label: 'מספר בית*',
      placeholder: 'מספר בית',
      controlName: 'houseNumber',
      required: true,
      note: null,
      cssClass: 'form-field-house',
    },
    {
      id: 'neighborhood',
      label: 'שכונה*',
      placeholder: 'באיזו שכונה נמצא הנכס?',
      controlName: 'neighborhood',
      required: true,
      note: null,
      cssClass: 'form-field-neighborhood',
    },
  ];

  // Checkbox fields data
  checkboxFields = [
    {
      id: 'rear-property',
      controlName: 'rearProperty',
      label: 'נכס עורפי',
      cssClass: 'form-field-rear-property',
    },
    {
      id: 'updates',
      controlName: 'updates',
      label: 'שופץ לאחרונה',
      cssClass: 'form-field-updates',
    },
  ];

  constructor(
    private dropdownService: DropdownService,
    public formService: FormsService,
    public stepsService: CreateAddStepsService,
    private adsService: AdsService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    // Get the form fields with default values
    this.form = this.formService.getFormFields(2);

    // Get existing ad data
    const savedAd = this.adsService.getNewAd();

    // Populate form with saved values if they exist
    if (savedAd) {
      Object.keys(this.form.controls).forEach((key) => {
        if (savedAd[key as keyof Ad] !== undefined && savedAd[key as keyof Ad] !== null) {
          this.form.get(key)?.setValue(savedAd[key as keyof Ad]);
        }
      });

      // Set active direction and view if saved
      if (savedAd.directions) {
        this.activeDirection = savedAd.directions;
      }

      if (savedAd.view) {
        this.activeView = savedAd.view;
      }
    }

    this.propertyTypeOptions = this.dropdownService.getPropertyTypeOptions();
    this.conditionOptions = this.dropdownService.getConditionOptions();
    this.currentStep = this.stepsService.getCurrentOpenedStep();
  }

  handleSubmit(event: Event): void {
    event.preventDefault();

    // Log validation status
    console.log('Form validation state:', { isValid: this.form.valid });

    if (this.form.invalid) {
      console.log('Form is invalid, marking all fields as touched');
      this.form.markAllAsTouched();
      return;
    }

    // Form is valid, proceed with submission
    console.log('Form is valid, proceeding with submission');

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
      updates: formValues.updates,
    };

    // Save ad data
    this.adsService.updateNewAd(adData);
    console.log('Ad data saved');

    // Force the navigation to step 3 directly
    this.stepsService.setCurrentOpenedStep(2); // Index 2 corresponds to step 3
    console.log('Set step to 3 (index 2)');

    // Scroll to top of page
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  openStep(step: number) {
    this.currentStep = step;
  }

  openModal(): void {
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  onPropertyTypeSelected(option: { value: string; label: string }): void {
    console.log('Property Type Selected:', option);
  }

  onConditionSelected(option: { value: string; label: string }): void {
    console.log('Selected Condition:', option);
  }

  setActiveDirection(direction: number): void {
    this.activeDirection = direction;
  }

  setActiveView(view: number): void {
    this.activeView = view;
  }

  // TrackBy functions for performance optimization
  trackByModalField(_index: number, field: { id: string }): string {
    return field.id;
  }

  trackByFormField(_index: number, field: { id: string }): string {
    return field.id;
  }

  trackByCheckboxField(_index: number, field: { id: string }): string {
    return field.id;
  }
}
