import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreakdownDetails } from './breakdown-details';

describe('BreakdownDetails', () => {
  let component: BreakdownDetails;
  let fixture: ComponentFixture<BreakdownDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreakdownDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BreakdownDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
