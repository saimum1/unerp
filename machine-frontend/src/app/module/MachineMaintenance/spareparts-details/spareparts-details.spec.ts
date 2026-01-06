import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SparepartsDetails } from './spareparts-details';

describe('SparepartsDetails', () => {
  let component: SparepartsDetails;
  let fixture: ComponentFixture<SparepartsDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SparepartsDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SparepartsDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
