import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateAddStep5Component } from './create-add-step5.component';

describe('CreateAddStep5Component', () => {
  let component: CreateAddStep5Component;
  let fixture: ComponentFixture<CreateAddStep5Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreateAddStep5Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CreateAddStep5Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
