import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

export interface RangeValue {
  from: number;
  to: number;
}

const DEFAULT_FLOOR_RANGE: RangeValue = { from: 0, to: 50 };
const DEFAULT_SIZE_RANGE: RangeValue = { from: 0, to: 500 };
const defaultBuiltRange = (): RangeValue => ({ from: 1950, to: new Date().getFullYear() });

@Injectable({
  providedIn: 'root',
})
export class FilterStateService {
  private readonly selectedPropertyFeatures = new BehaviorSubject<string[]>([]);
  readonly selectedPropertyFeatures$ = this.selectedPropertyFeatures.asObservable();

  private readonly selectedPropertyConditions = new BehaviorSubject<string[]>([]);
  readonly selectedPropertyConditions$ = this.selectedPropertyConditions.asObservable();

  private readonly selectedPropertyTypes = new BehaviorSubject<string[]>([]);
  readonly selectedPropertyTypes$ = this.selectedPropertyTypes.asObservable();

  private readonly floorRange = new BehaviorSubject<RangeValue>(DEFAULT_FLOOR_RANGE);
  readonly floorRange$ = this.floorRange.asObservable();

  private readonly sizeRange = new BehaviorSubject<RangeValue>(DEFAULT_SIZE_RANGE);
  readonly sizeRange$ = this.sizeRange.asObservable();

  private readonly builtRange = new BehaviorSubject<RangeValue>(defaultBuiltRange());
  readonly builtRange$ = this.builtRange.asObservable();

  private readonly entryDate = new BehaviorSubject<string>('');
  readonly entryDate$ = this.entryDate.asObservable();

  private readonly immediateEntry = new BehaviorSubject<boolean>(false);
  readonly immediateEntry$ = this.immediateEntry.asObservable();

  private readonly freeSearchText = new BehaviorSubject<string>('');
  readonly freeSearchText$ = this.freeSearchText.asObservable();

  private readonly freeSearchInput = new Subject<string>();

  constructor() {
    this.freeSearchInput
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((text) => this.freeSearchText.next(text));
  }

  togglePropertyFeature(feature: string): void {
    this.toggleInList(this.selectedPropertyFeatures, feature);
  }

  getSelectedPropertyFeatures(): string[] {
    return this.selectedPropertyFeatures.value;
  }

  togglePropertyCondition(condition: string): void {
    this.toggleInList(this.selectedPropertyConditions, condition);
  }

  getSelectedPropertyConditions(): string[] {
    return this.selectedPropertyConditions.value;
  }

  addPropertyType(id: string): void {
    const current = this.selectedPropertyTypes.value;
    if (!current.includes(id)) {
      this.selectedPropertyTypes.next([...current, id]);
    }
  }

  removePropertyType(id: string): void {
    const current = this.selectedPropertyTypes.value;
    const index = current.indexOf(id);
    if (index !== -1) {
      const next = [...current];
      next.splice(index, 1);
      this.selectedPropertyTypes.next(next);
    }
  }

  updateSelectedPropertyTypes(ids: string[]): void {
    this.selectedPropertyTypes.next([...ids]);
  }

  getSelectedPropertyTypes(): string[] {
    return this.selectedPropertyTypes.value;
  }

  updateFloorRange(range: RangeValue): boolean {
    if (!isValidRange(range, 0, 100)) return false;
    this.floorRange.next(range);
    return true;
  }

  updateSizeRange(range: RangeValue): boolean {
    if (!isValidRange(range, 0, 1000)) return false;
    this.sizeRange.next(range);
    return true;
  }

  updateBuiltRange(range: RangeValue): boolean {
    if (!isValidRange(range, 1800, new Date().getFullYear())) return false;
    this.builtRange.next(range);
    return true;
  }

  getFloorRange(): RangeValue {
    return this.floorRange.value;
  }

  getSizeRange(): RangeValue {
    return this.sizeRange.value;
  }

  getBuiltRange(): RangeValue {
    return this.builtRange.value;
  }

  updateEntryDate(date: string): void {
    this.entryDate.next(date);
  }

  getEntryDate(): string {
    return this.entryDate.value;
  }

  updateImmediateEntry(immediate: boolean): void {
    this.immediateEntry.next(immediate);
  }

  getImmediateEntry(): boolean {
    return this.immediateEntry.value;
  }

  setFreeSearchText(text: string): void {
    this.freeSearchInput.next(text);
  }

  getFreeSearchText(): string {
    return this.freeSearchText.value;
  }

  resetAll(): void {
    this.selectedPropertyFeatures.next([]);
    this.selectedPropertyConditions.next([]);
    this.selectedPropertyTypes.next([]);
    this.floorRange.next(DEFAULT_FLOOR_RANGE);
    this.sizeRange.next(DEFAULT_SIZE_RANGE);
    this.builtRange.next(defaultBuiltRange());
    this.entryDate.next('');
    this.immediateEntry.next(false);
    this.freeSearchText.next('');
  }

  private toggleInList(subject: BehaviorSubject<string[]>, value: string): void {
    const current = subject.value;
    const index = current.indexOf(value);
    if (index === -1) {
      subject.next([...current, value]);
    } else {
      const next = [...current];
      next.splice(index, 1);
      subject.next(next);
    }
  }
}

function isValidRange(range: RangeValue, min: number, max: number): boolean {
  return range.from >= min && range.to <= max && range.from <= range.to;
}
