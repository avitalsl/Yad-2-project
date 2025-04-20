import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { Ad } from '../../models/ad.model';
import { AdsService } from '../../services/ads.service';
import { FormControl, FormGroup } from '@angular/forms';
import { FormsService } from '../../services/forms.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { DropdownService } from '../../services/dropdown.service';
import { CreateAddStepsService } from '../../core/services/create-add-steps.service';

@Component({
  selector: 'app-create-add-step3',
  templateUrl: './create-add-step3.component.html',
  styleUrl: './create-add-step3.component.scss'
})
export class CreateAddStep3Component implements OnInit {
  form!: FormGroup
  bathrooms: any[] = [1, 2, 3, '4+']
  parkings: any[] = [1, 2, 3, 'ללא']
  balconyOptions: any[] = [1, 2, 3, 4, 'ללא']
  properytDetails: { name: string; icon: SafeHtml }[] = []
  textDetailsCounter = new FormControl('')
  numOfRooms: { value: string; label: string }[] = []
  selectedRoomsOption: { value: string; label: string } | null = null
  selectedBathroomOption: any | null = 1
  selectedParkingOption: any | null = 1
  selectedBalconyOption: any | null = 1
  selectedPropertyDetails: string[] | null = null

  constructor(private formService: FormsService, private stepsService: CreateAddStepsService,
    private dropdownService: DropdownService, private adsService: AdsService
  ) { }

  ngOnInit(): void {
    this.form = this.formService.getFormFields(3)
    this.properytDetails = this.stepsService.getPropertyDetailsStep3()
    this.numOfRooms = this.dropdownService.getNumberOfRoomsOptions()
    this.selectedPropertyDetails = this.stepsService.getChosenDetailsStep3()
  }

  selectBathroomOptions(option: any) {
    this.selectedBathroomOption = option
  }

  selectBalconyOptions(option: any) { 
    this.selectedBalconyOption = option
  }

  selectParkingOptions(option: any) {
    this.selectedParkingOption = option
  }

  selectPropertyDetail(option: string) {
    console.log('Selected Property Details:', this.selectedPropertyDetails)
    if (!this.selectedPropertyDetails) {
      this.selectedPropertyDetails = []
    }
    if (this.selectedPropertyDetails.includes(option)) {
      this.selectedPropertyDetails = this.selectedPropertyDetails.filter(item => item !== option)
    } else {
      this.selectedPropertyDetails.push(option)
    }
  }

  isPropertyDetailSelected(option: string) {
    return this.selectedPropertyDetails?.includes(option)
  }

  handleSubmit(event: Event): void {
    event.preventDefault();
    if (!this.form.invalid) {    // changed from !this.form.invalid to this.form.invalid
      this.form.markAllAsTouched();
      return;
    }
    const formValues = this.form.value as Ad;
    console.log(this.selectedPropertyDetails)
    const adData: Partial<Ad> = {
      numOfRooms: formValues.numOfRooms,
      bathrooms: this.selectedBathroomOption,
      parking: this.selectedParkingOption,
      balcony: this.selectedBalconyOption,
      propertyCharacteristics: this.selectedPropertyDetails ?? [],
      propertyDescription: this.textDetailsCounter.value || ''
    };
    this.adsService.updateNewAd(adData);
  
    console.log('New ad updated (Step 3):', this.adsService.getNewAd());
  
    this.stepsService.getNextStep();
  }

  openPreviousStep() { 
    this.stepsService.getPreviousStep()
  }


  
}
