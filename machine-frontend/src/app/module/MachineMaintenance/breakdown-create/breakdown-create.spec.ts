import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BreakdownCreateComponent } from './breakdown-create';

describe('BreakdownCreateComponent', () => {
  let component: BreakdownCreateComponent;
  let fixture: ComponentFixture<BreakdownCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreakdownCreateComponent]   // Standalone component
    }).compileComponents();

    fixture = TestBed.createComponent(BreakdownCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

