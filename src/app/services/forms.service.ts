import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class FormsService {
  createForm(fields: {name: string, value: any, validators?: any[]}[],): FormGroup {
    const formGroup: {[key: string]: FormControl} = {}
    fields.forEach((field) => {
      formGroup[field.name] = new FormControl(field.value, field.validators);
    })
    return new FormGroup(formGroup);
  }

  ngOnInit(): void {
    
  }

  constructor() { }

  getPropertyFormFields(): FormGroup {
    return this.createForm([
      { name: 'location', value: '', validators: [Validators.required] },
      { name: 'street', value: '', validators: [Validators.required] },
      { name: 'houseNumber', value: '', validators: [Validators.required] },
      { name: 'floor', value: '', validators: [Validators.required] },
      { name: 'totalFloors', value: '', validators: [Validators.required] },
      { name: 'onPillars', value: false },
      { name: 'neighborhood', value: { value: '', disabled: true } },
      { name: 'area', value: { value: '', disabled: true } },
      { name: 'type', value: '', validators: [Validators.required] },
      { name: 'condition', value: '', validators: [Validators.required] },
      { name: 'directions', value: false },
      { name: 'view', value: true },
      { name: 'rearProperty', value: true },
      { name: 'updates', value: false },
    ])
  }

  getCreateAddStep3FormFields(): FormGroup {
    return this.createForm([
      { name: 'numOfRooms', value: '', validators: [Validators.required] },
      { name: 'bathrooms', value: '', validators: [Validators.required] },
      { name: 'parking', value: '', validators: [Validators.required] },
      { name: 'balcony', value: '', validators: [Validators.required] },
      { name: 'propertyCharacteristics', value: '', validators: [Validators.required] },
      { name: 'propertydescription', value: false },
    ])
  }

  getcreateAddStep4FormFields(): FormGroup {
    return this.createForm([
      { name: 'numOfPayments', value: '', validators: [Validators.required] },
      { name: 'houseComitteFee', value: '', validators: [Validators.required] },
      { name: 'properyTax', value: '', validators: [Validators.required] },
      { name: 'builtSquareMeters', value: '', validators: [Validators.required] },
      { name: 'gardenSquareMeters', value: '', validators: [Validators.required] },
      { name: 'totalSquareMeters', value: '', validators: [Validators.required] },
      { name: 'price', value: '', validators: [Validators.required] },
      { name: 'pricePerSquareMeter', value: '', validators: [Validators.required] },
      { name: 'entryDate', value: '', validators: [Validators.required] },
      { name: 'immediateEntry', value: '', validators: [Validators.required] },
      { name: 'isFlexible', value: '', validators: [Validators.required] },
      { name: 'isLongTerm', value: '', validators: [Validators.required] },
    ])
  }
}


