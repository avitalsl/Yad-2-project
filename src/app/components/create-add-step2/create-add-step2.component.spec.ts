import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateAddStep2Component } from './create-add-step2.component';

describe('CreateAddStep2Component', () => {
  let component: CreateAddStep2Component;
  let fixture: ComponentFixture<CreateAddStep2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreateAddStep2Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CreateAddStep2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
