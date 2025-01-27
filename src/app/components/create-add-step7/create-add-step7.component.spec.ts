import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateAddStep7Component } from './create-add-step7.component';

describe('CreateAddStep7Component', () => {
  let component: CreateAddStep7Component;
  let fixture: ComponentFixture<CreateAddStep7Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreateAddStep7Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CreateAddStep7Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
