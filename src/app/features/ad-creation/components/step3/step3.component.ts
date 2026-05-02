import { Component, OnInit } from '@angular/core';
import { Ad } from '../../../../models/ad.model';
import { AdsService } from '../../../../core/services/ads.service';
import { FormControl, FormGroup } from '@angular/forms';
import { FormsService } from '../../../../shared/services/forms.service';
import { SafeHtml } from '@angular/platform-browser';
import { DropdownService } from '../../../../shared/services/dropdown.service';
import { CreateAddStepsService } from '../../services/create-add-steps.service';
import { DropdownOption } from '../../../../models/dropdown-option.model';

type CountOption = number | string;

@Component({
    selector: 'app-step3',
    templateUrl: './step3.component.html',
    styleUrls: ['./step3.component.scss'],
    standalone: false
})
export class Step3Component implements OnInit {
  form!: FormGroup;
  bathrooms: CountOption[] = [1, 2, 3, '4+'];
  parkings: CountOption[] = [1, 2, 3, 'ללא'];
  balconyOptions: CountOption[] = [1, 2, 3, 4, 'ללא'];
  propertyDetails: { name: string; icon: SafeHtml }[] = [];
  textDetailsCounter = new FormControl('');
  numOfRooms: DropdownOption[] = [];
  selectedRoomsOption: DropdownOption | null = null;
  selectedBathroomOption: CountOption | null = 1;
  selectedParkingOption: CountOption | null = 1;
  selectedBalconyOption: CountOption | null = 1;
  selectedPropertyDetails: string[] | null = null;

  constructor(
    public formService: FormsService,
    public stepsService: CreateAddStepsService,
    private dropdownService: DropdownService,
    private adsService: AdsService
  ) {}

  ngOnInit(): void {
    // Get the form fields with default values
    this.form = this.formService.getFormFields(3);

    // Get existing ad data
    const savedAd = this.adsService.getNewAd();

    // Populate form with saved values if they exist
    if (savedAd) {
      // Set form control values from saved ad data
      Object.keys(this.form.controls).forEach((key) => {
        if (savedAd[key as keyof Ad] !== undefined && savedAd[key as keyof Ad] !== null) {
          this.form.get(key)?.setValue(savedAd[key as keyof Ad]);
        }
      });

      // Set selected options from saved data
      if (savedAd.bathrooms) {
        this.selectedBathroomOption = savedAd.bathrooms;
      }

      if (savedAd.parking) {
        this.selectedParkingOption = savedAd.parking;
      }

      if (savedAd.balcony) {
        this.selectedBalconyOption = savedAd.balcony;
      }

      if (savedAd.propertyDescription) {
        this.textDetailsCounter.setValue(savedAd.propertyDescription);
      }

      // Load saved property characteristics
      if (savedAd.propertyCharacteristics && savedAd.propertyCharacteristics.length > 0) {
        this.selectedPropertyDetails = savedAd.propertyCharacteristics;
      }
    }

    this.propertyDetails = this.stepsService.getPropertyDetailsStep3();
    this.numOfRooms = this.dropdownService.getNumberOfRoomsOptions();

    // Only set selectedPropertyDetails from stepsService if not already loaded from saved data
    if (!this.selectedPropertyDetails) {
      this.selectedPropertyDetails = this.stepsService.getChosenDetailsStep3();
    }
  }

  selectBathroomOptions(option: CountOption) {
    this.selectedBathroomOption = option;
  }

  selectBalconyOptions(option: CountOption) {
    this.selectedBalconyOption = option;
  }

  selectParkingOptions(option: CountOption) {
    this.selectedParkingOption = option;
  }

  selectPropertyDetail(option: string) {
    console.log('Selected Property Details:', this.selectedPropertyDetails);
    if (!this.selectedPropertyDetails) {
      this.selectedPropertyDetails = [];
    }
    if (this.selectedPropertyDetails.includes(option)) {
      this.selectedPropertyDetails = this.selectedPropertyDetails.filter((item) => item !== option);
    } else {
      this.selectedPropertyDetails.push(option);
    }
  }

  isPropertyDetailSelected(option: string) {
    return this.selectedPropertyDetails?.includes(option);
  }

  handleSubmit(event: Event): void {
    console.log('handleSubmit called in Step 3');
    event.preventDefault();
    console.log('Form validity:', this.form.valid);
    console.log('Form values:', this.form.value);
    console.log('Form errors:', this.form.errors);
    console.log('numOfRooms valid:', this.form.get('numOfRooms')?.valid);
    console.log('numOfRooms value:', this.form.get('numOfRooms')?.value);
    console.log('numOfRooms errors:', this.form.get('numOfRooms')?.errors);
    console.log('selectedRoomsOption:', this.selectedRoomsOption);

    if (this.form.invalid) {
      console.log('Form is invalid, marking all touched');
      this.form.markAllAsTouched();
      return;
    }

    // Form is valid at this point
    const formValues = this.form.value as Ad;
    console.log('Selected property details:', this.selectedPropertyDetails);
    const adData: Partial<Ad> = {
      numOfRooms: formValues.numOfRooms,
      bathrooms: this.selectedBathroomOption?.toString() ?? '',
      parking: this.selectedParkingOption?.toString() ?? '',
      balcony: this.selectedBalconyOption?.toString() ?? '',
      propertyCharacteristics: this.selectedPropertyDetails ?? [],
      propertyDescription: this.textDetailsCounter.value || '',
    };
    console.log('Data being saved:', adData);
    this.adsService.updateNewAd(adData);

    console.log('New ad updated (Step 3):', this.adsService.getNewAd());
    console.log('Trying to navigate to next step...');
    this.stepsService.getNextStep();
    console.log('Navigation method called');
  }

  openPreviousStep() {
    this.stepsService.getPreviousStep();
  }
}
