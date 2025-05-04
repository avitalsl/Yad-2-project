import { Component, OnInit } from '@angular/core';
import { CreateAddStepsService } from '../../services/create-add-steps.service';

@Component({
  selector: 'app-step7',
  templateUrl: './step7.component.html',
  styleUrls: ['./step7.component.scss']
})
export class Step7Component implements OnInit {
  constructor(public stepsService: CreateAddStepsService) {}

  ngOnInit(): void {}

  openPreviousStep() {
    this.stepsService.getPreviousStep();
  }

  createFinalAd() {
    // Implementation for final ad creation
  }
}
