import { Component, OnInit } from '@angular/core';
import { CreateAddStepsService } from '../../services/create-add-steps.service';

@Component({
  selector: 'app-step6',
  templateUrl: './step6.component.html',
  styleUrls: ['./step6.component.scss']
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

  handleSubmit() {}

  openNextStep() {
    this.stepsService.getNextStep();
  }
}
