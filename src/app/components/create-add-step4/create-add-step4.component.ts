import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { CreateAddStepsService } from '../../services/create-add-steps.service';
import { DropdownService } from '../../services/dropdown.service';
import { FormsService } from '../../services/forms.service';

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
  private dropdownService: DropdownService) { }

  ngOnInit(): void {
    this.form = this.formService.getcreateAddStep4FormFields()
    this.numOfPayments = this.dropdownService.getNumOfPaymentsOptions()
    this.form?.valueChanges.subscribe(() => {
      this.calculatePricePerMeter()
    })
  }

  calculatePricePerMeter(): void {
    const totalPrice = this.form.get('price')?.value;
    const totalArea = this.form.get('totalSquareMeters')?.value;
    console.log(totalPrice, totalArea)
    if (totalPrice > 0 && totalArea > 0) {
      const calculatedValue = (totalPrice / totalArea).toFixed(2);
      this.form.get('pricePerSquareMeter')?.setValue(calculatedValue, { emitEvent: false });
    } else {
      this.form.get('pricePerSquareMeter')?.setValue(0, { emitEvent: false });
    }
  }

  openNextStep() {  
    this.stepsService.getNextStep()
  }

  openPreviousStep() { 
    this.stepsService.getPreviousStep()
  }

}
