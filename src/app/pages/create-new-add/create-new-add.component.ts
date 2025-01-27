import { Component } from '@angular/core';
import { CreateAddStep1Component } from '../../components/create-add-step1/create-add-step1.component'
import { CreateAddStep2Component } from '../../components/create-add-step2/create-add-step2.component'
import { CreateAddStep3Component } from '../../components/create-add-step3/create-add-step3.component'
import { CreateAddStep4Component } from '../../components/create-add-step4/create-add-step4.component'
import { CreateAddStep5Component } from '../../components/create-add-step5/create-add-step5.component'
import { CreateAddStep6Component } from '../../components/create-add-step6/create-add-step6.component'
import { CreateAddStep7Component } from '../../components/create-add-step7/create-add-step7.component'

@Component({
  selector: 'app-create-new-add',
  templateUrl: './create-new-add.component.html',
  styleUrl: './create-new-add.component.scss'
})
export class CreateNewAddComponent {
  steps = [
    { name: 'Step 1', component: CreateAddStep1Component, header: 'אני רוצה למכור נכס' },
    { name: 'Step 2', component: CreateAddStep2Component, header: 'כתובת הנכס' },
    { name: 'Step 3', component: CreateAddStep3Component, header: 'על הנכס' },
    { name: 'Step 4', component: CreateAddStep4Component, header: 'תשלומים, תאריכים ועוד' },
    { name: 'Step 5', component: CreateAddStep5Component, header: 'תמונות וסרטונים' },
    { name: 'Step 6', component: CreateAddStep6Component, header: 'פרטי התקשרות' },
    { name: 'Step 7', component: CreateAddStep7Component, header: 'בחירת המסלול שלך' }
  ]

  openedStep: number | null = 0

  ngOnInit() {
    
  }

  toggleStep(index: number): void {
    this.openedStep = this.openedStep === index ? null : index
  }

}
