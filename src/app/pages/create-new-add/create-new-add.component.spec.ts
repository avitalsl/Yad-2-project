import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateNewAddComponent } from './create-new-add.component';

describe('CreateNewAddComponent', () => {
  let component: CreateNewAddComponent;
  let fixture: ComponentFixture<CreateNewAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreateNewAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CreateNewAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
