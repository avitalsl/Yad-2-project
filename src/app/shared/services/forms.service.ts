import { Injectable } from '@angular/core';
import { FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { Ad } from '../../models/ad.model';

interface FormFieldConfig<T> {
  name: keyof T;
  value: T[keyof T];
  validators?: ValidatorFn[];
}

@Injectable({
  providedIn: 'root',
})
export class FormsService {
  createForm<T>(fields: FormFieldConfig<T>[]): FormGroup {
    const formGroup: { [key: string]: FormControl } = {};
    fields.forEach((field) => {
      formGroup[field.name as string] = new FormControl(field.value, field.validators);
    });
    return new FormGroup(formGroup);
  }

  /**
   * Check if a form field has validation errors and has been touched
   * @param form - The FormGroup instance
   * @param fieldName - The name of the field to check
   * @returns boolean indicating if field should show error state
   */
  hasFieldError(form: FormGroup, fieldName: string): boolean {
    const field = form.get(fieldName);
    return !!(field && !field.valid && field.touched);
  }

  /**
   * Check if a form field is valid
   * @param form - The FormGroup instance
   * @param fieldName - The name of the field to check
   * @returns boolean indicating if field is valid
   */
  isFieldValid(form: FormGroup, fieldName: string): boolean {
    const field = form.get(fieldName);
    return !!(field && field.valid);
  }

  /**
   * Check if a form field has been touched
   * @param form - The FormGroup instance
   * @param fieldName - The name of the field to check
   * @returns boolean indicating if field has been touched
   */
  isFieldTouched(form: FormGroup, fieldName: string): boolean {
    const field = form.get(fieldName);
    return !!(field && field.touched);
  }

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
          { name: 'area', value: '', validators: [] },
          { name: 'type', value: '', validators: [Validators.required] },
          { name: 'condition', value: '', validators: [Validators.required] },
          { name: 'directions', value: 1, validators: [Validators.required] },
          { name: 'view', value: 1, validators: [Validators.required] },
          { name: 'rearProperty', value: false },
          { name: 'updates', value: false },
        ]);
      case 3:
        return this.createForm<Ad>([
          { name: 'numOfRooms', value: '', validators: [Validators.required] },
          { name: 'bathrooms', value: '1', validators: [] },
          { name: 'parking', value: '1', validators: [] },
          { name: 'balcony', value: '1', validators: [] },
          { name: 'propertyCharacteristics', value: [], validators: [] },
          { name: 'propertyDescription', value: false },
        ]);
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
        ]);
      default:
        throw new Error(`Invalid step number: ${step}`);
    }
  }
}
