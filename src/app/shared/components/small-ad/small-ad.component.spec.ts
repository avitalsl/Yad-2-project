import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmallAdComponent } from './small-ad.component';

describe('SmallAdComponent', () => {
  let component: SmallAdComponent;
  let fixture: ComponentFixture<SmallAdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SmallAdComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SmallAdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
