import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { DropdownOption } from '../../models/dropdown-option.model';

@Injectable({
  providedIn: 'root',
})
export class DropdownService {
  private currentOpenedDroptown: string = '';
  dropdownStateChange = new Subject<string>();
  numOfPayments: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  getPropertyTypeOptions(): DropdownOption[] {
    return [
      { value: 'apartment', label: 'דירה' },
      { value: 'garden-apartment', label: 'דירת גן' },
      { value: 'private-house', label: 'בית פרטי/קוטג׳' },
      { value: 'penthouse', label: 'גג/פנטהאוז' },
      { value: 'land-lots', label: 'מגרשים' },
      { value: 'duplexes', label: 'דופלקס' },
      { value: 'tourism', label: 'תיירות ונופש' },
      { value: 'semi-detached', label: 'דו משפחתי' },
      { value: 'basement', label: 'מרתף/פרטר' },
      { value: 'triplex', label: 'טריפלקס' },
      { value: 'housing-units', label: 'יחידת דיור' },
      { value: 'farm', label: 'משק חקלאי' },
      { value: 'auxiliary-farm', label: 'משק עזר' },
      { value: 'assisted-living', label: 'דיור מוגן' },
      { value: 'home-exchange', label: 'החלפת דירות' },
      { value: 'sublet', label: 'סאבלט' },
      { value: 'apartment-building', label: 'בניין מגורים (את הבניין כולו)' },
      { value: 'studio', label: 'סטודיו/לופט' },
      { value: 'storage-unit', label: 'מחסן' },
      { value: 'buying-group', label: 'קב׳ רכישה/זכות לנכס' },
      { value: 'parking', label: 'חניה' },
      { value: 'general', label: 'כללי' },
    ];
  }

  getConditionOptions(): DropdownOption[] {
    return [
      { value: 'new', label: 'חדש מקבלן (לא גרו בו בכלל)' },
      { value: 'like-new', label: 'חדש (נכס בן עד 10 שנים)' },
      { value: 'renovated', label: 'משופץ (שופץ ב5 השנים האחרונות)' },
      { value: 'preserved', label: 'במצב שמור (במצב טוב, לא שופץ)' },
      { value: 'needs-renovation', label: 'דרוש שיפוץ (דרוש לעבודות שיפוץ)' },
    ];
  }

  getNumberOfRoomsOptions(): DropdownOption[] {
    return [
      { value: '0', label: '0' },
      { value: '1', label: '1' },
      { value: '1.5', label: '1.5' },
      { value: '2', label: '2' },
      { value: '2.5', label: '2.5' },
      { value: '3', label: '3' },
      { value: '3.5', label: '3.5' },
      { value: '4', label: '4' },
      { value: '4.5', label: '4.5' },
      { value: '5', label: '5' },
      { value: '5.5', label: '5.5' },
      { value: '6', label: '6' },
      { value: '6.5', label: '6.5' },
      { value: '7', label: '7' },
      { value: '7.5', label: '7.5' },
      { value: '8', label: '8' },
      { value: '8.5', label: '8.5' },
      { value: '9', label: '9' },
      { value: '9.5', label: '9.5' },
      { value: '10', label: '10' },
      { value: '10.5', label: '10.5' },
      { value: '11', label: '11' },
      { value: '11.5', label: '11.5' },
      { value: '12', label: '12' },
      { value: '12.5', label: '12.5' },
    ];
  }

  getNumOfPaymentsOptions(): DropdownOption[] {
    return [
      { value: '1', label: 'חודשי' },
      { value: '2', label: 'חודשיים' },
      { value: '3', label: 'רבעון' },
      { value: '4', label: 'רבעוניים' },
      { value: '5', label: '5 חודשים' },
      { value: '6', label: 'חצי שנתי' },
      { value: '7', label: '7 חודשים' },
      { value: '8', label: '8 חודשים' },
      { value: '9', label: '9 חודשים' },
      { value: '10', label: '10 חודשים' },
      { value: '11', label: '11 חודשים' },
      { value: '12', label: 'שנתי' },
      { value: 'גמיש', label: 'גמיש' },
    ];
  }

  setOpenedDropdown(id: string): void {
    if (this.currentOpenedDroptown !== id) {
      this.currentOpenedDroptown = id;
      this.dropdownStateChange.next(id);
    }
  }

  closeOpenedDropdown(): void {
    this.currentOpenedDroptown = '';
    this.dropdownStateChange.next('');
  }

  get currentOpenedDropdown(): string {
    return this.currentOpenedDroptown;
  }
}
