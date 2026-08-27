import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DoctorDashboardComponent } from './dashboard';
import { provideRouter } from '@angular/router';

describe('DoctorDashboardComponent', () => {
  let component: DoctorDashboardComponent;
  let fixture: ComponentFixture<DoctorDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoctorDashboardComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoctorDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the dashboard component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with statistics and recent patients data', () => {
    expect(component.stats.length).toBeGreaterThan(0);
    expect(component.recentPatients.length).toBe(3);
    expect(component.recentPatients[0].name).toEqual('Rahul');
  });
});