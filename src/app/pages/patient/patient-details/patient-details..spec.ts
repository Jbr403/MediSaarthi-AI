import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BasicDetailsComponent } from './patient-details';
import { provideRouter } from '@angular/router';

describe('BasicDetailsComponent', () => {
  let component: BasicDetailsComponent;
  let fixture: ComponentFixture<BasicDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BasicDetailsComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BasicDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should validate required fields before submission', () => {
    // Safely spy on window.alert using window['alert'] to bypass TS strict property checking
    const alertSpy = spyOn(window, 'alert' as keyof Window);
    
    component.patientDetails.fullName = '';
    component.onSubmit();
    
    expect(alertSpy).toHaveBeenCalledWith('Please fill in the required fields (Name, Age, Gender).');
  });

});