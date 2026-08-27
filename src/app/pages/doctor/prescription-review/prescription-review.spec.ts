import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PrescriptionReviewComponent } from './prescription-review';
import { provideRouter } from '@angular/router';

describe('PrescriptionReviewComponent', () => {
  let component: PrescriptionReviewComponent;
  let fixture: ComponentFixture<PrescriptionReviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrescriptionReviewComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrescriptionReviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the prescription review component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default patient values', () => {
    expect(component.patientName).toBeDefined();
    expect(component.isFirstVisit).toBe(false); // Changed from toBeFalse() to be universally compatible
  });
});