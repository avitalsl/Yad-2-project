import {
  Component,
  ViewChildren,
  QueryList,
  OnDestroy,
  ViewChild,
  ElementRef,
  ChangeDetectorRef,
  NgZone,
  Inject,
  PLATFORM_ID,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Subscription } from 'rxjs';
import { Step1Component } from '../../components/step1/step1.component';
import { Step2Component } from '../../components/step2/step2.component';
import { Step3Component } from '../../components/step3/step3.component';
import { Step4Component } from '../../components/step4/step4.component';
import { Step5Component } from '../../components/step5/step5.component';
import { Step6Component } from '../../components/step6/step6.component';
import { Step7Component } from '../../components/step7/step7.component';
import { CreateAddStepsService } from '../../services/create-add-steps.service';

@Component({
  selector: 'app-create-new-add',
  templateUrl: './create-new-add.component.html',
  styleUrls: ['./create-new-add.component.scss'],
})
export class CreateNewAddComponent implements OnDestroy {
  steps = [
    { step: '1', component: Step1Component, header: 'אני רוצה למכור נכס' },
    { step: '2', component: Step2Component, header: 'כתובת הנכס' },
    { step: '3', component: Step3Component, header: 'על הנכס' },
    { step: '4', component: Step4Component, header: 'תשלומים, תאריכים ועוד' },
    { step: '5', component: Step5Component, header: 'תמונות וסרטונים' },
    { step: '6', component: Step6Component, header: 'פרטי התקשרות' },
    { step: '7', component: Step7Component, header: 'בחירת המסלול שלך' },
  ];
  @ViewChild('stepElement', { static: false }) stepElement!: ElementRef;
  whoRents: string | null = null;
  openedStep: number | null = 0;
  private subscription: Subscription | null = null;

  constructor(
    private createAddStepsService: CreateAddStepsService,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.subscription = this.createAddStepsService.currentOpenedStep$.subscribe((step) => {
      console.log(`Step changed from ${this.openedStep} to ${step}`);

      // Use NgZone.run to ensure proper change detection cycle
      this.ngZone.run(() => {
        // Update current step
        this.openedStep = step;

        // Schedule scroll action after view update
        setTimeout(() => {
          console.log('Scrolling to top');
          this.scrollToTop();
        }, 100);
      });
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  scrollToElement(index: number): void {
    // Force change detection before scrolling
    this.cdr.detectChanges();

    // Run scroll outside of Angular zone for better performance
    this.ngZone.runOutsideAngular(() => {
      setTimeout(() => {
        if (this.stepElement?.nativeElement) {
          console.log(`Scrolling to element for step ${index}`);
          this.stepElement.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          console.log('Step element not found, scrolling to top');
          if (isPlatformBrowser(this.platformId)) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }
      }, 200);
    });
  }

  toggleStep(index: number): void {
    console.log(`Toggling step to ${index}, current is ${this.openedStep}`);
    this.openedStep = this.openedStep === index ? null : index;
    // Force change detection to ensure UI updates
    this.cdr.detectChanges();
  }

  scrollToTop(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
