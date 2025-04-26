import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { DomSanitizer } from '@angular/platform-browser';

@Injectable()
export class CreateAddStepsService {
  private currentOpenedStepSubject = new BehaviorSubject<number | null>(0);
  currentOpenedStep$ = this.currentOpenedStepSubject.asObservable();
  private choosenDetailStep3Subject = new BehaviorSubject<string[] | null>([]);
  choosenDetailStep3$ = this.choosenDetailStep3Subject.asObservable();

  constructor(private sanitizer: DomSanitizer) { }

  getCurrentOpenedStep(): number {
    return this.currentOpenedStepSubject.value ?? 0;
  }

  setCurrentOpenedStep(step: number): void {
    this.currentOpenedStepSubject.next(step);
  }

  getNextStep(): void {
    this.currentOpenedStepSubject.next(this.currentOpenedStepSubject.value! + 1);
  }

  getPreviousStep(): void {
    this.currentOpenedStepSubject.next(this.currentOpenedStepSubject.value! - 1);
  }

  getChosenDetailsStep3(): string[] {
    return this.choosenDetailStep3Subject.value ?? [];
  }

  setChosenDetailsStep3(details: string[]): void {
    this.choosenDetailStep3Subject.next(details);
  }

  getPropertyDetailsStep3() {
    // Simplified version with just a few items
    return [
      { name: 'גישה לנכים', icon: this.sanitizer.bypassSecurityTrustHtml('<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M9.473 5.818a.884.884 0 100-1.769.884.884 0 000 1.77zm0 1.684a2.569 2.569 0 100-5.137 2.569 2.569 0 000 5.137zM11.777 10.092c0-.465.377-.842.843-.842h3.282a.842.842 0 110 1.684H12.62a.842.842 0 01-.843-.842z" fill="currentColor"></path></svg>') },
      { name: 'מיזוג', icon: this.sanitizer.bypassSecurityTrustHtml('<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M13.108 3.736a.736.736 0 00-1.472 0v1.023l-.685-.685-.068-.06a.67.67 0 00-.88 1.008l1.633 1.632v2.94a.736.736 0 001.473 0v-2.94l1.632-1.632.06-.069a.67.67 0 00-.06-.879l-.069-.06a.67.67 0 00-.879.06l-.684.685V3.735z" fill="currentColor"></path></svg>') },
      { name: 'מעלית', icon: this.sanitizer.bypassSecurityTrustHtml('<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M8 6.98a2.75 2.75 0 00-2.75 2.75v11c0 .414.336.75.75.75h6a.75.75 0 00.75-.75v-13a.75.75 0 00-.75-.75H8z" fill="currentColor"></path></svg>') }
    ];
  }
}
