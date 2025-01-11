import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-add',
  templateUrl: './create-add.component.html',
  styleUrl: './create-add.component.scss'
})
export class CreateAddComponent implements OnInit {
  currentStep: number = 2
  form!: FormGroup
  isModalOpen: boolean = false;
  directions: number[] = [4, 3, 2, 1]
  activeDirection: number = 1
  views: number[] = [4, 3, 2, 1]
  activeView: number = 1
  isTypeDropdownOpen: boolean = false
  selectedType: { value: string; label: string } | null = null
  propertyTypeOptions = [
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
 ]
 isConditionDropdownOpen: boolean = false
 selectedCondition: { value: string; label: string } | null = null
 conditionOptions = [
  { value: 'new', label: 'חדש מקבלן (לא גרו בו בכלל)' },
  { value: 'like-new', label: 'חדש (נכס בן עד 10 שנים)' },
  { value: 'renovated', label: 'משופץ (שופץ ב5 השנים האחרונות)' },
  { value: 'preserved', label: 'במצב שמור (במצב טוב, לא שופץ)' },
  { value: 'needs-renovation', label: 'דרוש שיפוץ (דרוש לעבודות שיפוץ)' },
]


  constructor() { }

  ngOnInit(): void {
    this.form = new FormGroup({
      location: new FormControl('', Validators.required),
      street: new FormControl('', Validators.required),
      houseNumber: new FormControl('', Validators.required),
      floor: new FormControl('', Validators.required),
      totalFloors: new FormControl('', Validators.required),
      onPillars: new FormControl(false),
      neighborhood: new FormControl({ value: '', disabled: true }),
      area: new FormControl({ value: '', disabled: true }),
      type: new FormControl('', Validators.required),
      condition: new FormControl('', Validators.required),
      /* directions: new FormControl([]),
      view: new FormControl([]), */
      rearProperty: new FormControl(false),
      updates: new FormControl(false)
    })
  }

  openModal(): void {
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  setActiveDirection(direction: number): void {
    this.activeDirection = direction
  }

  setActiveView(view: number): void {
    this.activeView = view
  }

  closeStep(step: number) {
    this.currentStep = step;
  }

  openStep(step: number) {
    this.currentStep = step
  }

  handleSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched()
      return;
    }
    this.openStep(3)
  }

  toggleDropdown(field: 'type' | 'condition'): void {
    if (field === 'type') {
      this.isTypeDropdownOpen = !this.isTypeDropdownOpen;
      this.isConditionDropdownOpen = false;
    } else if (field === 'condition') {
      this.isConditionDropdownOpen = !this.isConditionDropdownOpen;
      this.isTypeDropdownOpen = false;
    }
  }

  selectDropdownOption(field: 'type' | 'condition', option: { value: string, label: string}): void {
    if (field === 'type') {
      this.selectedType = option;
      this.form.get('type')?.setValue(option.value)
      this.isTypeDropdownOpen = false;
    } else if (field === 'condition') {
      this.selectedCondition = option;
      this.form.get('condition')?.setValue(option.value)
      this.isConditionDropdownOpen = false;
     }
}}
