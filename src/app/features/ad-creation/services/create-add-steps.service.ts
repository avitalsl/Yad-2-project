import { Injectable, Signal, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { DomSanitizer } from '@angular/platform-browser';

@Injectable()
export class CreateAddStepsService {
  private readonly _currentOpenedStep = signal<number | null>(0);
  readonly currentOpenedStep: Signal<number | null> = this._currentOpenedStep.asReadonly();
  readonly currentOpenedStep$ = toObservable(this._currentOpenedStep);

  private readonly _choosenDetailStep3 = signal<string[] | null>([]);
  readonly choosenDetailStep3: Signal<string[] | null> = this._choosenDetailStep3.asReadonly();
  readonly choosenDetailStep3$ = toObservable(this._choosenDetailStep3);

  constructor(private sanitizer: DomSanitizer) {}

  getCurrentOpenedStep(): number {
    return this._currentOpenedStep() ?? 0;
  }

  setCurrentOpenedStep(step: number): void {
    this._currentOpenedStep.set(step);
  }

  getNextStep(): void {
    this._currentOpenedStep.update((current) => (current ?? 0) + 1);
  }

  getPreviousStep(): void {
    this._currentOpenedStep.update((current) => (current ?? 0) - 1);
  }

  getChosenDetailsStep3(): string[] {
    return this._choosenDetailStep3() ?? [];
  }

  setChosenDetailsStep3(details: string[]): void {
    this._choosenDetailStep3.set(details);
  }

  getPropertyDetailsStep3() {
    // Full list of all 13 property characteristics
    return [
      {
        name: 'גישה לנכים',
        icon: this.sanitizer.bypassSecurityTrustHtml(
          '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M9.473 5.818a.884.884 0 100-1.769.884.884 0 000 1.77zm0 1.684a2.569 2.569 0 100-5.137 2.569 2.569 0 000 5.137zM11.777 10.092c0-.465.377-.842.843-.842h3.282a.842.842 0 110 1.684H12.62a.842.842 0 01-.843-.842z" fill="currentColor"></path></svg>'
        ),
      },
      {
        name: 'מיזוג',
        icon: this.sanitizer.bypassSecurityTrustHtml(
          '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="product-details_featureIcon__W6GmC"><path fill-rule="evenodd" clip-rule="evenodd" d="M17.108 9.736V8.273c0-2.06-1.666-3.726-3.726-3.726h-2.52c-2.06 0-3.726 1.666-3.726 3.726v1.463H4.84v1.472h14.559V9.736h-2.29zM8.637 8.273c0-1.233.996-2.229 2.226-2.229h2.519c1.229 0 2.226.996 2.226 2.229v1.463H8.636V8.273zm4.47-4.537a.736.736 0 00-1.471 0v1.023l-.685-.685-.069-.06a.67.67 0 00-.879 1.008l1.633 1.632v2.94a.736.736 0 001.472 0V6.654l1.633-1.633.06-.068a.67.67 0 00-.06-.879l-.07-.06a.67.67 0 00-.879.06l-.684.685V3.736zm5.736 8.854a.883.883 0 100 1.766.883.883 0 000-1.766zm-13.546 0a.883.883 0 100 1.766.883.883 0 000-1.766zM7.025 16.53v.883h10.195v-.882H7.025zm0-1.174h10.195v-.883H7.025v.883zm10.195-2.057H7.025v-.883h10.195v.883z" fill="currentColor"></path></svg>'
        ),
      },
      {
        name: 'מעלית',
        icon: this.sanitizer.bypassSecurityTrustHtml(
          '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="product-details_featureIcon__W6GmC"><path fill-rule="evenodd" clip-rule="evenodd" d="M8 6.98a2.75 2.75 0 00-2.75 2.75v11c0 .414.336.75.75.75h6a.75.75 0 00.75-.75v-13a.75.75 0 00-.75-.75H8zM6.75 9.73c0-.691.56-1.25 1.25-1.25h3.25v11.5h-4.5V9.73z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M12 6.98a.75.75 0 00-.75.75v13c0 .414.336.75.75.75h6a.75.75 0 00.75-.75v-11A2.75 2.75 0 0016 6.98h-4zm.75 1.5H16c.69 0 1.25.559 1.25 1.25v10.25h-4.5V8.48zM17.088 3.793l-.007-.009-.037-.038-1.802-1.613a.536.536 0 00-.65-.043l-.01.006-.041.032-1.78 1.615a.483.483 0 00.003.724.536.536 0 00.652.043l.008-.006.042-.033 1.425-1.293 1.438 1.286c.2.179.51.178.71-.002a.482.482 0 00.049-.67z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M17.158 3.72l.007.009a.582.582 0 01-.06.807.635.635 0 01-.843.003l-1.37-1.227-1.364 1.238-.048.037-.009.006a.636.636 0 01-.773-.052.583.583 0 01-.004-.872l1.785-1.62.047-.036.01-.006a.636.636 0 01.773.052l1.807 1.618.042.043zm-2.267-.542l1.438 1.286c.2.179.51.178.71-.002a.482.482 0 00.049-.67l-.007-.008-.037-.038-1.802-1.613a.536.536 0 00-.65-.043l-.01.006-.041.032-1.78 1.615a.483.483 0 00.003.724.536.536 0 00.652.043l.008-.006.042-.033 1.425-1.293zM10.488 2.807l-.007.009-.037.038-1.802 1.613a.536.536 0 01-.65.043l-.01-.006-.041-.033-1.78-1.614a.483.483 0 01.003-.724.536.536 0 01.651-.043l.01.006.04.033 1.426 1.293L9.73 2.136c.2-.18.51-.178.71.002a.482.482 0 01.049.67z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M10.558 2.88l.007-.009a.582.582 0 00-.06-.807.635.635 0 00-.843-.003l-1.37 1.227L6.928 2.05l-.048-.037-.009-.006a.636.636 0 00-.773.052.583.583 0 00-.004.872L7.88 4.55l.047.036.01.006a.636.636 0 00.773-.052l1.807-1.618.042-.043zm-2.267.542L9.73 2.136c.2-.18.51-.178.71.002a.482.482 0 01.049.67l-.007.008-.037.038-1.802 1.613a.536.536 0 01-.65.043l-.01-.006-.041-.033-1.78-1.614a.483.483 0 01.003-.724.536.536 0 01.651-.043l.01.006.04.033 1.426 1.293z" fill="currentColor"></path></svg>'
        ),
      },
      {
        name: 'ממ"ד',
        icon: this.sanitizer.bypassSecurityTrustHtml(
          '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="product-details_featureIcon__W6GmC"><path fill-rule="evenodd" clip-rule="evenodd" d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zM5 4.5h14c.282 0 .5.218.5.5v7H19v-2.5h-5V7h5V4.5h-5V9h-4V4.5H8.5V9h-4V4.5H5zm11.5 14H19v-3h-2.5v3zm0-4.5H19v-1.5h-2.5V14zm-11-5h2.5v2H5.5V9zm0 3.5h2.5v5H5a.5.5 0 01-.5-.5v-4.5h1zm3.5 5V9h4v8.5H9zm5 0V14H19v4.5a.5.5 0 01-.5.5h-4z" fill="currentColor"></path></svg>'
        ),
      },
      {
        name: 'מחסן',
        icon: this.sanitizer.bypassSecurityTrustHtml(
          '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="product-details_featureIcon__W6GmC"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.5 6c-.276 0-.5.228-.5.5v14.047c0 .246.224.453.47.453h15.06c.246 0 .47-.207.47-.453V6.5c0-.272-.224-.5-.5-.5H4.5zm9.766 4.875c-.12.047-.203.167-.203.297v1.89h-4.125v-1.89c0-.13-.047-.25-.203-.297L8.25 10.5h-2.25v5.625h4.407c.183-.454.62-.75 1.093-.75.474 0 .911.296 1.094.75H17v-5.625h-2.25l-1.484.375zM19.5 4.03v16.517c0 1.1-.97 1.971-2.07 1.971H6.57c-1.1 0-2.07-.872-2.07-1.97V4.03c0-.272.26-.507.52-.54l6.75-1.97a4.235 4.235 0 012.46 0l6.75 1.97c.26.033.52.268.52.54zm-6.141 6.345c.401.165.641.554.641.969v.906h1.5a.75.75 0 010 1.5h-1.5V15h1.5a.75.75 0 010 1.5H8.5a.75.75 0 010-1.5H10v-1.25H8.5a.75.75 0 010-1.5H10v-.906c0-.415.287-.804.688-.97l2-1a1.035 1.035 0 01.67 0l2 1z" fill="currentColor"></path></svg>'
        ),
      },
      {
        name: 'דלתות פנדור',
        icon: this.sanitizer.bypassSecurityTrustHtml(
          '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="product-details_featureIcon__W6GmC"><path fill-rule="evenodd" clip-rule="evenodd" d="M8 2h8v20H8V2zm2 10a1 1 0 100-2 1 1 0 000 2z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M8 2v20h8V2H8zm1.5 1.5h5v17h-5v-17z" fill="currentColor"></path></svg>'
        ),
      },
      {
        name: 'ריהוט',
        icon: this.sanitizer.bypassSecurityTrustHtml(
          '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="product-details_featureIcon__W6GmC"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.5 15.75h1a.75.75 0 010 1.5h-1a.75.75 0 010-1.5zm-7-7a2.25 2.25 0 012.25-2.25h10.5A2.25 2.25 0 0119.5 8.75v1.5h.75c.69 0 1.25.56 1.25 1.25v3.75h-1.5V11.5h-17v3.75h-1.5v-3.75c0-.69.56-1.25 1.25-1.25h.75v-1.5zm1.5 0v1.5h13v-1.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75zm8 5.25h-4v3h4v-3zm-5.5 0H4.5v3h3v-3zm7 0v3h3v-3h-3z" fill="currentColor"></path><path d="M11.5 5.5v-2a.5.5 0 01.5-.5h2a.5.5 0 01.5.5v2h2a.5.5 0 01.5.5v2a.5.5 0 01-.5.5h-8a.5.5 0 01-.5-.5v-2a.5.5 0 01.5-.5h3z" fill="currentColor"></path></svg>'
        ),
      },
      {
        name: 'משופצת',
        icon: this.sanitizer.bypassSecurityTrustHtml(
          '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="product-details_featureIcon__W6GmC"><path fill-rule="evenodd" clip-rule="evenodd" d="M10.5 15.75h3a.75.75 0 010 1.5h-3a.75.75 0 010-1.5zm-5.25-9h13.5v10.5h-13.5V6.75zm6.75 9h-5.25V8.25h5.25v7.5zm5.25 0h-3.75v-7.5h3.75v7.5z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M18.75 6.75v10.5h-13.5V6.75h13.5zM19.5 4.5H4.5c-.414 0-.75.336-.75.75v.75h16.5v-.75c0-.414-.336-.75-.75-.75zm0 15H4.5c-.414 0-.75-.336-.75-.75v-.75h16.5v.75c0 .414-.336.75-.75.75zm.848-16.93a2.992 2.992 0 00-1.098-.57H4.8c-.387 0-.77.107-1.107.318-.354.22-.657.551-.85.947l-2.003 4.114A.76.76 0 001.5 8c.422.014.692-.345.835-.596l1.866-3.829a.845.845 0 01.3-.33c.116-.073.25-.11.327-.11h14.383c.102.007.21.04.315.115.12.086.228.22.3.335l1.967 4.036a.842.842 0 00.784.38.758.758 0 00.671-.845l-2.035-4.117a2.973 2.973 0 00-1.113-1.468z" fill="currentColor"></path></svg>'
        ),
      },
      {
        name: 'סורגים',
        icon: this.sanitizer.bypassSecurityTrustHtml(
          '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="product-details_featureIcon__W6GmC"><path d="M4 20.67a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H4.75a.75.75 0 01-.75-.75z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M6.975 20.107V5.362c0-.698.56-1.264 1.25-1.264l7.55.007c.69 0 1.25.566 1.25 1.264v14.745h1.5V5.369c0-1.536-1.231-2.781-2.75-2.781l-7.55-.007c-1.52 0-2.75 1.245-2.75 2.78v14.746h1.5z" fill="currentColor"></path><path d="M15.75 13.448a1.184 1.184 0 11-2.367 0 1.184 1.184 0 012.367 0z" fill="currentColor"></path></svg>'
        ),
      },
      {
        name: 'חניה',
        icon: this.sanitizer.bypassSecurityTrustHtml(
          '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="product-details_featureIcon__W6GmC"><path fill-rule="evenodd" clip-rule="evenodd" d="M4 4h16v16H4V4zm10.98 1.5H4.5V7h5.98a3.5 3.5 0 110 7H8.5v4.5h-4V8.5h4.48a2 2 0 100-4H4.5V3h10.48a1.5 1.5 0 013 0h1.52v1.5h-4.5z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M14.62 4.94h1.6v10.62h-1.6V4.94zm2.88 0h1.6v10.62h-1.6V4.94z" fill="currentColor"></path></svg>'
        ),
      },
      {
        name: 'מטבח כשר',
        icon: this.sanitizer.bypassSecurityTrustHtml(
          '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="product-details_featureIcon__W6GmC"><path fill-rule="evenodd" clip-rule="evenodd" d="M5 4a1 1 0 00-1 1v14a1 1 0 001 1h14a1 1 0 001-1V5a1 1 0 00-1-1H5zm14 1.5H5a.5.5 0 00-.5.5v11.5h15V6a.5.5 0 00-.5-.5zm-1 13h-4.5V17H19.5v1.5zM4.5 18v-.5h9.5V18H4.5zm.75-6.75h1.5v-1.5h-1.5v1.5zm0-3h1.5v-1.5h-1.5v1.5zm4.5 0h1.5v-1.5h-1.5v1.5zm4.5 0h1.5v-1.5h-1.5v1.5zm-4.5 3h1.5v-1.5h-1.5v1.5zm4.5 0h1.5v-1.5h-1.5v1.5zm-9 3h1.5v-1.5h-1.5v1.5zm4.5 0h1.5v-1.5h-1.5v1.5zm4.5 0h1.5v-1.5h-1.5v1.5z" fill="currentColor"></path></svg>'
        ),
      },
      {
        name: 'יחידת הורים',
        icon: this.sanitizer.bypassSecurityTrustHtml(
          '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="product-details_featureIcon__W6GmC"><path fill-rule="evenodd" clip-rule="evenodd" d="M13.5 13.5h3v-9h-3v9zM7.5 13.5v-9h3v9h-3zm9 0v6h3v-6h-3zm-12 0h3v6h-3v-6zm14-10.5h-13v9h2v-7.5h2v7.5h5v-7.5h2v7.5h2v-9z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M8.5 6a1 1 0 100-2 1 1 0 000 2zm7 0a1 1 0 100-2 1 1 0 000 2z" fill="currentColor"></path></svg>'
        ),
      },
      {
        name: 'גישה לבעלי חיים',
        icon: this.sanitizer.bypassSecurityTrustHtml(
          '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="product-details_featureIcon__W6GmC"><path fill-rule="evenodd" clip-rule="evenodd" d="M6.023 9.238a1.502 1.502 0 01-1.1-1.82h-.001l.404-1.506a1.505 1.505 0 012.924.678v.002l-.404 1.508a1.5 1.5 0 01-1.823 1.138zm11.954 0a1.502 1.502 0 01-1.822-1.138l-.405-1.508v-.002a1.505 1.505 0 012.923-.678l.404 1.506h-.001a1.502 1.502 0 01-1.1 1.82zm-9.05.91a1.514 1.514 0 00-1.998-.666 1.5 1.5 0 00-.637 2.067l.83 1.306a1.499 1.499 0 002.623-1.399l-.818-1.308zm6.146-.666a1.514 1.514 0 00-1.998.666l-.817 1.308a1.499 1.499 0 002.624 1.399l.829-1.306a1.5 1.5 0 00-.638-2.067zM12 10.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9zm-6 4.5a6 6 0 1112 0 6 6 0 01-12 0zm6.75-1.5h-1.5a.75.75 0 000 1.5h1.5v1.5a.75.75 0 001.5 0v-1.5h1.5a.75.75 0 000-1.5h-1.5V12a.75.75 0 00-1.5 0v1.5z" fill="currentColor"></path></svg>'
        ),
      },
    ];
  }
}
