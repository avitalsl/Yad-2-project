import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../../shared/shared.module';

// Components
import { Step1Component } from './components/step1/step1.component';
import { Step2Component } from './components/step2/step2.component';
import { Step3Component } from './components/step3/step3.component';
import { Step4Component } from './components/step4/step4.component';
import { Step5Component } from './components/step5/step5.component';
import { Step6Component } from './components/step6/step6.component';
import { Step7Component } from './components/step7/step7.component';
import { CreateNewAddComponent } from './pages/create-new-add/create-new-add.component';
import { PersonalHeaderComponent } from '../../components/personal-header/personal-header.component';

// Services
import { CreateAddStepsService } from './services/create-add-steps.service';

@NgModule({
  declarations: [
    // Step components
    Step1Component,
    Step2Component,
    Step3Component,
    Step4Component,
    Step5Component,
    Step6Component,
    Step7Component,
    CreateNewAddComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule
  ],
  providers: [
    CreateAddStepsService
  ],
  exports: [
    CreateNewAddComponent
  ]
})
export class AdCreationModule { }
