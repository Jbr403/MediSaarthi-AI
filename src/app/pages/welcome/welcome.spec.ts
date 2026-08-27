import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WelcomeComponent } from './welcome';

describe('WelcomeComponent', () => {

  let component: WelcomeComponent;
  let fixture: ComponentFixture<WelcomeComponent>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [WelcomeComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(WelcomeComponent);
    component = fixture.componentInstance;

    await fixture.whenStable();
  });


  // Component should be created successfully
  it('should create', () => {
    expect(component).toBeTruthy();
  });


  // Default language should be English
  it('should have English as the default language', () => {
    expect(component.selectedLanguage).toBe('English');
  });


  // Default user type should be Patient
  it('should have Patient selected by default', () => {
    expect(component.selectedUserType).toBe('patient');
  });


  // Language selection should work
  it('should change the selected language', () => {

    component.selectedLanguage = 'Odia';

    component.changeLanguage();

    expect(component.selectedLanguage).toBe('Odia');
  });


  // Patient selection should work
  it('should select Patient', () => {

    component.selectUserType('patient');

    expect(component.selectedUserType).toBe('patient');
  });


  // Doctor selection should work
  it('should select Doctor', () => {

    component.selectUserType('doctor');

    expect(component.selectedUserType).toBe('doctor');
  });


  // Get Started should execute without errors
  it('should run getStarted without errors', () => {

    expect(() => component.getStarted()).not.toThrow();

  });

});