import { Component, ViewChildren, QueryList, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-create-new-add',
  templateUrl: './create-new-add.component.html',
  styleUrl: './create-new-add.component.scss'
})
export class CreateNewAddComponent implements OnDestroy {
  steps = [
    { step: '1', component: null, header: 'אני רוצה למכור נכס' },
    { step: '2', component: null, header: 'כתובת הנכס' },
    { step: '3', component: null, header: 'על הנכס' },
    { step: '4', component: null, header: 'תשלומים, תאריכים ועוד' },
    { step: '5', component: null, header: 'תמונות וסרטונים' },
    { step: '6', component: null, header: 'פרטי התקשרות' },
    { step: '7', component: null, header: 'בחירת המסלול שלך' }
  ]
  @ViewChild('stepElement', { static: false}) stepElement!: ElementRef
  whoRents: string | null = null
  openedStep: number | null = 0
  private subscription: Subscription | null = null

  constructor() {
    // Service injection will be added when the service is properly implemented
    // For now, we're just creating a placeholder component
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe()
  }

  scrollToElement(index: number): void {
   setTimeout(() => {
    this.stepElement?.nativeElement?.scrollIntoView({ behavior: 'smooth', block: 'start' })
   }, 100)
  }

  toggleStep(index: number): void {
    this.openedStep = this.openedStep === index ? null : index
  }
}
