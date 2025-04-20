import { Component, ViewChildren, QueryList, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CreateAddStep1Component } from '../../components/create-add-step1/create-add-step1.component'
import { CreateAddStep2Component } from '../../components/create-add-step2/create-add-step2.component'
import { CreateAddStep3Component } from '../../components/create-add-step3/create-add-step3.component'
import { CreateAddStep4Component } from '../../components/create-add-step4/create-add-step4.component'
import { CreateAddStep5Component } from '../../components/create-add-step5/create-add-step5.component'
import { CreateAddStep6Component } from '../../components/create-add-step6/create-add-step6.component'
import { CreateAddStep7Component } from '../../components/create-add-step7/create-add-step7.component'
import { CreateAddStepsService } from '../../core/services/create-add-steps.service'
import { Subscription } from 'rxjs'

@Component({
  selector: 'app-create-new-add',
  templateUrl: './create-new-add.component.html',
  styleUrl: './create-new-add.component.scss'
})
export class CreateNewAddComponent implements OnDestroy {
  steps = [
    { step: '1', component: CreateAddStep1Component, header: 'אני רוצה למכור נכס' },
    { step: '2', component: CreateAddStep2Component, header: 'כתובת הנכס' },
    { step: '3', component: CreateAddStep3Component, header: 'על הנכס' },
    { step: '4', component: CreateAddStep4Component, header: 'תשלומים, תאריכים ועוד' },
    { step: '5', component: CreateAddStep5Component, header: 'תמונות וסרטונים' },
    { step: '6', component: CreateAddStep6Component, header: 'פרטי התקשרות' },
    { step: '7', component: CreateAddStep7Component, header: 'בחירת המסלול שלך' }
  ]
  @ViewChild('stepElement', { static: false}) stepElement!: ElementRef
  whoRents: string | null = null
  openedStep: number | null = 0
  private subscription: Subscription | null = null

  constructor(private createAddStepsService: CreateAddStepsService) {
    this.subscription = this.createAddStepsService.currentOpenedStep$.subscribe(step => {
      this.openedStep = step
    })  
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
