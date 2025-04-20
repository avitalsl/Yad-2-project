import { Component } from '@angular/core';
import { CreateAddStepsService } from '../../core/services/create-add-steps.service';

@Component({
  selector: 'app-create-add-step6',
  templateUrl: './create-add-step6.component.html',
  styleUrl: './create-add-step6.component.scss'
})
export class CreateAddStep6Component {
  constructor(private stepsService: CreateAddStepsService) {}
  moreThen1Contact = false;

  addOrRemoveContact() {
    this.moreThen1Contact = !this.moreThen1Contact;
  }

  openPreviousStep() {
    this.stepsService.getNextStep();
  }

  handleSubmit() {}

  openNextStep() {
    this.stepsService.getPreviousStep();
  }
}
