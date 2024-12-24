import { Component } from '@angular/core';

@Component({
  selector: 'app-create-add',
  templateUrl: './create-add.component.html',
  styleUrl: './create-add.component.scss'
})
export class CreateAddComponent {
  currentStep: number = 1;

  closeStep(step: number) {
    this.currentStep = step;
  }

  openStep(step: number) {
    this.currentStep = step;
  }

  
}
