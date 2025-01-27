import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateAddStep3Component } from './create-add-step3.component';

describe('CreateAddStep3Component', () => {
  let component: CreateAddStep3Component;
  let fixture: ComponentFixture<CreateAddStep3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreateAddStep3Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CreateAddStep3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
