import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { CreateAddStepsService } from '../../services/create-add-steps.service';
import { DropdownService } from '../../../../shared/services/dropdown.service';
import { FormsService } from '../../../../shared/services/forms.service';
import { Ad } from '../../../../models/ad.model';
import { AdsService } from '../../../../core/services/ads.service';

@Component({
  selector: 'app-step4',
  templateUrl: './step4.component.html',
  styleUrls: ['./step4.component.scss']
})
export class Step4Component implements OnInit {
  form!: FormGroup
  numOfPayments: any[] = []
  selectedPaymentOption: any | null = ''

  constructor(private formService: FormsService, 
              public stepsService: CreateAddStepsService, 
              private dropdownService: DropdownService, 
              private adsService: AdsService) { }

  ngOnInit(): void {
    // Get the form fields with default values
    this.form = this.formService.getFormFields(4)
    
    // Get existing ad data
    const savedAd = this.adsService.getNewAd()
    
    // Populate form with saved values if they exist
    if (savedAd) {
      // Set form control values from saved ad data
      Object.keys(this.form.controls).forEach(key => {
        if (savedAd[key as keyof Ad] !== undefined && savedAd[key as keyof Ad] !== null) {
          this.form.get(key)?.setValue(savedAd[key as keyof Ad])
        }
      })
      
      // Set selected payment option if saved
      if (savedAd.numOfPayments) {
        this.selectedPaymentOption = savedAd.numOfPayments
      }
    }
    
    this.numOfPayments = this.dropdownService.getNumOfPaymentsOptions()
    
    // Subscribe to form changes to calculate price per meter
    this.form?.valueChanges.subscribe(() => {
      this.calculatePricePerMeter()
    })
    
    // Calculate price per meter initially if data exists
    this.calculatePricePerMeter()
  }

  calculatePricePerMeter(): void {
    const totalPrice = this.form.get('price')?.value;
    const totalArea = this.form.get('totalSquareMeters')?.value;
    if (totalPrice > 0 && totalArea > 0) {
      const calculatedValue = (totalPrice / totalArea).toFixed(2);
      this.form.get('pricePerSquareMeter')?.setValue(calculatedValue, { emitEvent: false });
    } else {
      this.form.get('pricePerSquareMeter')?.setValue(0, { emitEvent: false });
    }
  }

  handleSubmit(event: Event): void {
    event.preventDefault();
    console.log('Step 4 handleSubmit called');
    console.log('Form validity:', this.form.valid);
    console.log('Form values:', this.form.value);
    console.log('Form errors:', this.form.errors);
    
    // Check each required field
    console.log('numOfPayments valid:', this.form.get('numOfPayments')?.valid);
    console.log('numOfPayments value:', this.form.get('numOfPayments')?.value);
    console.log('numOfPayments errors:', this.form.get('numOfPayments')?.errors);
    
    console.log('totalSquareMeters valid:', this.form.get('totalSquareMeters')?.valid);
    console.log('totalSquareMeters value:', this.form.get('totalSquareMeters')?.value);
    console.log('totalSquareMeters errors:', this.form.get('totalSquareMeters')?.errors);
    
    console.log('entryDate valid:', this.form.get('entryDate')?.valid);
    console.log('entryDate value:', this.form.get('entryDate')?.value);
    console.log('entryDate errors:', this.form.get('entryDate')?.errors);
    
    if (this.form.invalid) {
      console.log('Step 4 form is invalid, marking all fields as touched');
      this.form.markAllAsTouched();
      return;
    }
    console.log('Form submitted', this.form.value);
    const formValue = this.form.value;
    const adData: Partial<Ad> = {
      numOfPayments: formValue.numOfPayments,
      houseCommitteeFee: formValue.houseCommitteeFee,
      propertyTax: formValue.propertyTax,
      builtSquareMeters: formValue.builtSquareMeters,
      gardenSquareMeters: formValue.gardenSquareMeters,
      totalSquareMeters: formValue.totalSquareMeters,
      price: formValue.price,
      pricePerSquareMeter: formValue.pricePerSquareMeter,
      entryDate: formValue.entryDate,
      immediateEntry: formValue.immediateEntry,
      isFlexible: formValue.isFlexible,
      isLongTerm: formValue.isLongTerm 
    }
    this.adsService.updateNewAd(adData);
    console.log(this.adsService.getNewAd());
    this.stepsService.getNextStep()
  }

  openNextStep() {  
    this.stepsService.getNextStep()
  }

  openPreviousStep() { 
    this.stepsService.getPreviousStep()
  }
}
