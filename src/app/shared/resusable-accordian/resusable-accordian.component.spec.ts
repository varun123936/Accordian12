import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResusableAccordianComponent } from './resusable-accordian.component';

describe('ResusableAccordianComponent', () => {
  let component: ResusableAccordianComponent;
  let fixture: ComponentFixture<ResusableAccordianComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ResusableAccordianComponent]
    });
    fixture = TestBed.createComponent(ResusableAccordianComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
