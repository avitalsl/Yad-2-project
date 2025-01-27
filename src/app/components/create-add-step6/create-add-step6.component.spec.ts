import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateAddStep6Component } from './create-add-step6.component';

describe('CreateAddStep6Component', () => {
  let component: CreateAddStep6Component;
  let fixture: ComponentFixture<CreateAddStep6Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreateAddStep6Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CreateAddStep6Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
