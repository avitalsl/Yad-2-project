import { Injectable, Signal, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { Observable, Subject } from 'rxjs';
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
  private readonly _selectedPropertyFeatures = signal<string[]>([]);
  readonly selectedPropertyFeatures: Signal<string[]> = this._selectedPropertyFeatures.asReadonly();
  readonly selectedPropertyFeatures$ = toObservable(this._selectedPropertyFeatures);

  private readonly _selectedPropertyConditions = signal<string[]>([]);
  readonly selectedPropertyConditions: Signal<string[]> =
    this._selectedPropertyConditions.asReadonly();
  readonly selectedPropertyConditions$ = toObservable(this._selectedPropertyConditions);

  private readonly _selectedPropertyTypes = signal<string[]>([]);
  readonly selectedPropertyTypes: Signal<string[]> = this._selectedPropertyTypes.asReadonly();
  readonly selectedPropertyTypes$ = toObservable(this._selectedPropertyTypes);

  private readonly _floorRange = signal<RangeValue>(DEFAULT_FLOOR_RANGE);
  readonly floorRange: Signal<RangeValue> = this._floorRange.asReadonly();

  private readonly _sizeRange = signal<RangeValue>(DEFAULT_SIZE_RANGE);
  readonly sizeRange: Signal<RangeValue> = this._sizeRange.asReadonly();

  private readonly _builtRange = signal<RangeValue>(defaultBuiltRange());
  readonly builtRange: Signal<RangeValue> = this._builtRange.asReadonly();

  private readonly _entryDate = signal<string>('');
  readonly entryDate: Signal<string> = this._entryDate.asReadonly();

  private readonly _immediateEntry = signal<boolean>(false);
  readonly immediateEntry: Signal<boolean> = this._immediateEntry.asReadonly();

  private readonly _freeSearchText = signal<string>('');
  readonly freeSearchText: Signal<string> = this._freeSearchText.asReadonly();
  readonly freeSearchText$: Observable<string> = toObservable(this._freeSearchText);

  private readonly freeSearchInput = new Subject<string>();

  constructor() {
    this.freeSearchInput
      .pipe(debounceTime(300), distinctUntilChanged(), takeUntilDestroyed())
      .subscribe((text) => this._freeSearchText.set(text));
  }

  togglePropertyFeature(feature: string): void {
    this._selectedPropertyFeatures.update((current) => toggleInList(current, feature));
  }

  getSelectedPropertyFeatures(): string[] {
    return this._selectedPropertyFeatures();
  }

  togglePropertyCondition(condition: string): void {
    this._selectedPropertyConditions.update((current) => toggleInList(current, condition));
  }

  getSelectedPropertyConditions(): string[] {
    return this._selectedPropertyConditions();
  }

  addPropertyType(id: string): void {
    this._selectedPropertyTypes.update((current) =>
      current.includes(id) ? current : [...current, id]
    );
  }

  removePropertyType(id: string): void {
    this._selectedPropertyTypes.update((current) => current.filter((x) => x !== id));
  }

  updateSelectedPropertyTypes(ids: string[]): void {
    this._selectedPropertyTypes.set([...ids]);
  }

  getSelectedPropertyTypes(): string[] {
    return this._selectedPropertyTypes();
  }

  updateFloorRange(range: RangeValue): boolean {
    if (!isValidRange(range, 0, 100)) return false;
    this._floorRange.set(range);
    return true;
  }

  updateSizeRange(range: RangeValue): boolean {
    if (!isValidRange(range, 0, 1000)) return false;
    this._sizeRange.set(range);
    return true;
  }

  updateBuiltRange(range: RangeValue): boolean {
    if (!isValidRange(range, 1800, new Date().getFullYear())) return false;
    this._builtRange.set(range);
    return true;
  }

  getFloorRange(): RangeValue {
    return this._floorRange();
  }

  getSizeRange(): RangeValue {
    return this._sizeRange();
  }

  getBuiltRange(): RangeValue {
    return this._builtRange();
  }

  updateEntryDate(date: string): void {
    this._entryDate.set(date);
  }

  getEntryDate(): string {
    return this._entryDate();
  }

  updateImmediateEntry(immediate: boolean): void {
    this._immediateEntry.set(immediate);
  }

  getImmediateEntry(): boolean {
    return this._immediateEntry();
  }

  setFreeSearchText(text: string): void {
    this.freeSearchInput.next(text);
  }

  getFreeSearchText(): string {
    return this._freeSearchText();
  }

  resetAll(): void {
    this._selectedPropertyFeatures.set([]);
    this._selectedPropertyConditions.set([]);
    this._selectedPropertyTypes.set([]);
    this._floorRange.set(DEFAULT_FLOOR_RANGE);
    this._sizeRange.set(DEFAULT_SIZE_RANGE);
    this._builtRange.set(defaultBuiltRange());
    this._entryDate.set('');
    this._immediateEntry.set(false);
    this._freeSearchText.set('');
  }
}

function toggleInList(list: string[], value: string): string[] {
  const index = list.indexOf(value);
  if (index === -1) return [...list, value];
  const next = [...list];
  next.splice(index, 1);
  return next;
}

function isValidRange(range: RangeValue, min: number, max: number): boolean {
  return range.from >= min && range.to <= max && range.from <= range.to;
}
