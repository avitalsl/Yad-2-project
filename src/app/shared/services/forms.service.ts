import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Ad } from '../../models/ad.model';

@Injectable({
  providedIn: 'root'
})
export class FormsService {
  createForm<T>(fields: {name: keyof T, value: T[keyof T], validators?: any[]}[],): FormGroup {
    const formGroup: {[key: string]: FormControl} = {}
    fields.forEach((field) => {
      formGroup[field.name as string] = new FormControl(field.value, field.validators);
    })
    return new FormGroup(formGroup);
  }

  ngOnInit(): void {
    
  }

  constructor() { }

  getFormFields(step: number): FormGroup {
    switch (step) {
      case 2:
        return this.createForm<Ad>([
          { name: 'location', value: '', validators: [Validators.required] },
          { name: 'street', value: '', validators: [Validators.required] },
          { name: 'houseNumber', value: '', validators: [Validators.required] },
          { name: 'floor', value: '', validators: [Validators.required] },
          { name: 'totalFloors', value: '', validators: [Validators.required] },
          { name: 'onPillars', value: false },
          { name: 'neighborhood', value: '', validators: [] },
          { name: 'area',value: '', validators: [] },
          { name: 'type', value: '', validators: [Validators.required] },
          { name: 'condition', value: '', validators: [Validators.required] },
          { name: 'directions', value: 1, validators: [Validators.required] },
          { name: 'view', value: 1, validators: [Validators.required] },
          { name: 'rearProperty', value: false },
          { name: 'updates', value: false },
        ])
      case 3:
        return this.createForm<Ad>([
          { name: 'numOfRooms', value: '', validators: [Validators.required] },
          { name: 'bathrooms', value: '1', validators: [] },
          { name: 'parking', value: '1', validators: [] },
          { name: 'balcony', value: '1', validators: [] },
          { name: 'propertyCharacteristics', value: [], validators: [] },
          { name: 'propertyDescription', value: false },
        ])
      case 4:
        return this.createForm<Ad>([
          { name: 'numOfPayments', value: '', validators: [] },
          { name: 'houseCommitteeFee', value: '', validators: [] },
          { name: 'propertyTax', value: '', validators: [] },
          { name: 'builtSquareMeters', value: '', validators: [] },
          { name: 'gardenSquareMeters', value: '', validators: [] },
          { name: 'totalSquareMeters', value: '', validators: [] },
          { name: 'price', value: '', validators: [] },
          { name: 'pricePerSquareMeter', value: '', validators: [] },
          { name: 'entryDate', value: '', validators: [] },
          { name: 'immediateEntry', value: false, validators: [] },
          { name: 'isFlexible', value: false, validators: [] },
          { name: 'isLongTerm', value: false, validators: [] },
        ])
        default:
          throw new Error(`Invalid step number: ${step}`);
    }
  }
}


