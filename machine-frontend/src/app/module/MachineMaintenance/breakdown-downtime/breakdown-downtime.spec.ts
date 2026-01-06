import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DowntimeTableComponent } from './breakdown-downtime';

describe('DowntimeTableComponent', () => {
  let component: DowntimeTableComponent;
  let fixture: ComponentFixture<DowntimeTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DowntimeTableComponent]  // standalone component
    }).compileComponents();

    fixture = TestBed.createComponent(DowntimeTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
