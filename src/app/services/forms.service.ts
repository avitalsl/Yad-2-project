import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Ad } from '../models/ad.model';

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
        ]);
        break;
      case 3:
        return this.createForm<Ad>([
          { name: 'numOfRooms', value: '', validators: [Validators.required] },
          { name: 'bathrooms', value: '1', validators: [Validators.required] },
          { name: 'parking', value: '1', validators: [Validators.required] },
          { name: 'balcony', value: '1', validators: [Validators.required] },
          { name: 'propertyCharacteristics', value: '', validators: [Validators.required] },
          { name: 'propertyDescription', value: false },
        ]);
        break;
      case 4:
        return this.createForm<Ad>([
          { name: 'numOfPayments', value: '', validators: [Validators.required] },
          { name: 'houseCommitteeFee', value: '', validators: [Validators.required] },
          { name: 'propertyTax', value: '', validators: [Validators.required] },
          { name: 'builtSquareMeters', value: '', validators: [Validators.required] },
          { name: 'gardenSquareMeters', value: '', validators: [Validators.required] },
          { name: 'totalSquareMeters', value: '', validators: [Validators.required] },
          { name: 'price', value: '', validators: [Validators.required] },
          { name: 'pricePerSquareMeter', value: '', validators: [Validators.required] },
          { name: 'entryDate', value: '', validators: [Validators.required] },
          { name: 'immediateEntry', value: '', validators: [Validators.required] },
          { name: 'isFlexible', value: '', validators: [Validators.required] },
          { name: 'isLongTerm', value: '', validators: [Validators.required] },
        ]);
        break;
      default:
        throw new Error(`Invalid step number: ${step}`);
    }
  }
}
