import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DoctorScheduleComponent } from './schedule';
import { provideRouter } from '@angular/router';

describe('DoctorScheduleComponent', () => {
  let component: DoctorScheduleComponent;
  let fixture: ComponentFixture<DoctorScheduleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoctorScheduleComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoctorScheduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should list available doctors', () => {
    expect(component.doctors.length).toBeGreaterThan(0);
  });
});