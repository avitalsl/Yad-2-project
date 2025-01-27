import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateAddStep4Component } from './create-add-step4.component';

describe('CreateAddStep4Component', () => {
  let component: CreateAddStep4Component;
  let fixture: ComponentFixture<CreateAddStep4Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreateAddStep4Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CreateAddStep4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
