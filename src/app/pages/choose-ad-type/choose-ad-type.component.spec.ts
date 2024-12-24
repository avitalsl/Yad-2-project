import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChooseAdTypeComponent } from './choose-ad-type.component';

describe('ChooseAdTypeComponent', () => {
  let component: ChooseAdTypeComponent;
  let fixture: ComponentFixture<ChooseAdTypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChooseAdTypeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ChooseAdTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
