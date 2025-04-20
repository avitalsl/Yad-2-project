import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { CreateAddStepsService } from '../../core/services/create-add-steps.service';
import { DropdownService } from '../../services/dropdown.service';
import { FormsService } from '../../services/forms.service';
import { Ad } from '../../models/ad.model';
import { AdsService } from '../../services/ads.service';

@Component({
  selector: 'app-create-add-step4',
  templateUrl: './create-add-step4.component.html',
  styleUrl: './create-add-step4.component.scss'
})
export class CreateAddStep4Component {
  form!: FormGroup
  numOfPayments: any[] = []
  selectedPaymentOption: any | null = ''

  constructor(private formService: FormsService, private stepsService: CreateAddStepsService, 
  private dropdownService: DropdownService, private adsService: AdsService) { }

  ngOnInit(): void {
    this.form = this.formService.getFormFields(4)
    this.numOfPayments = this.dropdownService.getNumOfPaymentsOptions()
    this.form?.valueChanges.subscribe(() => {
      this.calculatePricePerMeter()
    })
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
    if (this.form.invalid) { //change to this.form.valid
      console.log('Marking all fields as touched');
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
