import { Component } from '@angular/core';
import { CreateAddStepsService } from '../../core/services/create-add-steps.service';

@Component({
  selector: 'app-create-add-step7',
  templateUrl: './create-add-step7.component.html',
  styleUrl: './create-add-step7.component.scss'
})
export class CreateAddStep7Component {

  constructor(private stepsService: CreateAddStepsService) {}


  openPreviousStep() {
    this.stepsService.getNextStep();
  }

  createFinalAd() {
    
  }
}
