import { Component, EventEmitter, Output } from '@angular/core';
import { CreateAddStepsService } from '../../services/create-add-steps.service';

@Component({
    selector: 'app-step1',
    templateUrl: './step1.component.html',
    styleUrls: ['./step1.component.scss'],
    standalone: false
})
export class Step1Component {
  @Output() childEvent = new EventEmitter<string>();
  adTypes = [
    {
      name: 'מכירה',
      icon: 'https://www.yad2.co.il/publish-ad/_next/image?url=https%3A%2F%2Fassets.yad2.co.il%2Fmango%2Fillustrations%2Fspot%2FPurchase.svg&w=256&q=75',
      details: '',
    },
    {
      name: 'השכרה',
      icon: 'https://www.yad2.co.il/publish-ad/_next/image?url=https%3A%2F%2Fassets.yad2.co.il%2Fmango%2Fillustrations%2Fspot%2FRent.svg&w=256&q=75',
      details: '',
    },
    {
      name: 'מסחרי',
      icon: 'https://www.yad2.co.il/publish-ad/_next/image?url=https%3A%2F%2Fassets.yad2.co.il%2Fmango%2Fillustrations%2Fspot%2FCommercial.svg&w=256&q=75',
      details: 'מחסנים, קליניקות, משרדים',
    },
    {
      name: 'עסקים למכירה',
      icon: 'https://www.yad2.co.il/publish-ad/_next/image?url=https%3A%2F%2Fassets.yad2.co.il%2Fmango%2Fillustrations%2Fspot%2Fbusiness-off.svg&w=256&q=75',
      details: 'הייטק, בתי קפה וכו׳',
    },
  ];
  chosenAdType: number | null = null;
  whoRent: string | null = null;

  constructor(private createAddStepsService: CreateAddStepsService) {}

  toggleAdType(event: MouseEvent, index: number): void {
    event.stopPropagation();
    if (this.chosenAdType === index) {
      this.chosenAdType = null;
    } else {
      this.chosenAdType = index;
    }
  }

  openNextStep(): void {
    this.createAddStepsService.setCurrentOpenedStep(1);
  }
}
