import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DoctorApprovalComponent } from './approval';
import { provideRouter } from '@angular/router';

describe('DoctorApprovalComponent', () => {
  let component: DoctorApprovalComponent;
  let fixture: ComponentFixture<DoctorApprovalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoctorApprovalComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoctorApprovalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the approval component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default signature status false', () => {
    expect(component.isSigned).toBe(false);
  });
});