import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class FormsService {
  createPropertyForm(fields: {name: string, value: any, validators?: any[]}[],): FormGroup {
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
    return this.createPropertyForm([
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
    return this.createPropertyForm([
      { name: 'numOfRooms', value: '', validators: [Validators.required] },
      { name: 'bathrooms', value: '', validators: [Validators.required] },
      { name: 'parking', value: '', validators: [Validators.required] },
      { name: 'balcony', value: '', validators: [Validators.required] },
      { name: 'propertyCharacteristics', value: '', validators: [Validators.required] },
      { name: 'propertydescription', value: false },
    ])
  }
}


