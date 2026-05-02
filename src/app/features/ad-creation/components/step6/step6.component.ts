import { Component, OnInit } from '@angular/core';
import { CreateAddStepsService } from '../../services/create-add-steps.service';

@Component({
    selector: 'app-step6',
    templateUrl: './step6.component.html',
    styleUrls: ['./step6.component.scss'],
    standalone: false
})
export class Step6Component implements OnInit {
  constructor(public stepsService: CreateAddStepsService) {}

  moreThen1Contact = false;

  ngOnInit(): void {}

  addOrRemoveContact() {
    this.moreThen1Contact = !this.moreThen1Contact;
  }

  openPreviousStep() {
    this.stepsService.getPreviousStep();
  }

  handleSubmit() {
    // Save form data if needed
    // Currently would save contact information

    // Log the current step before proceeding
    console.log('Current step before navigation:', this.stepsService.getCurrentOpenedStep());

    // Steps are zero-indexed, so Step 7 is at index 6
    console.log('Explicitly navigating to step 7 (index 6)');
    this.stepsService.setCurrentOpenedStep(6);
    console.log('Current step after navigation:', this.stepsService.getCurrentOpenedStep());
  }

  openNextStep() {
    this.stepsService.getNextStep();
  }
}
