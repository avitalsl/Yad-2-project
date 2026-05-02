import { Component } from '@angular/core';

interface PanelOption {
  id: string;
  title: string;
  cssClass: string;
}

@Component({
    selector: 'app-personal-page',
    templateUrl: './personal-page.component.html',
    styleUrl: './personal-page.component.scss',
    standalone: false
})
export class PersonalPageComponent {
  panelOptions: PanelOption[] = [
    { id: 'option1', title: 'המודעות שלי', cssClass: 'panel-option option1' },
    { id: 'option2', title: 'עדכון פרטים', cssClass: 'panel-option option2' },
    { id: 'option3', title: 'סטטיסטיקות', cssClass: 'panel-option option3' },
    { id: 'option4', title: 'מודעות שמורות', cssClass: 'panel-option option4' },
    { id: 'option5', title: 'חיפושים אחרונים', cssClass: 'panel-option option5' },
    { id: 'option6', title: 'טיפים ומידע', cssClass: 'panel-option option6' },
  ];

  trackByPanelOption(index: number, option: PanelOption): string {
    return option.id;
  }
}
