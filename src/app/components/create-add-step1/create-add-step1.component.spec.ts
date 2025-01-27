import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateAddStep1Component } from './create-add-step1.component';

describe('CreateAddStep1Component', () => {
  let component: CreateAddStep1Component;
  let fixture: ComponentFixture<CreateAddStep1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreateAddStep1Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CreateAddStep1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
