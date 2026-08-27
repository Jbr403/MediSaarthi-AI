import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import {
  DoctorLoginComponent
} from './doctor-login';

describe('DoctorLoginComponent', () => {

  let component: DoctorLoginComponent;

  let fixture:
    ComponentFixture<DoctorLoginComponent>;


  beforeEach(async () => {

    await TestBed.configureTestingModule({

      imports: [
        DoctorLoginComponent
      ]

    }).compileComponents();


    fixture =
      TestBed.createComponent(
        DoctorLoginComponent
      );


    component =
      fixture.componentInstance;

    fixture.detectChanges();

  });


  it('should create', () => {

    expect(component)
      .toBeTruthy();

  });


  it('should show login by default', () => {

    expect(component.isLogin)
      .toBe(true);

  });


  it('should switch to register', () => {

    component.showRegister();

    expect(component.isLogin)
      .toBe(false);

  });


  it('should switch back to login', () => {

    component.showRegister();

    component.showLogin();

    expect(component.isLogin)
      .toBe(true);

  });


  it('should toggle login and register', () => {

    component.toggleAuthMode();

    expect(component.isLogin)
      .toBe(false);


    component.toggleAuthMode();

    expect(component.isLogin)
      .toBe(true);

  });


  it('should toggle password visibility', () => {

    expect(component.showPassword)
      .toBe(false);


    component.togglePassword();

    expect(component.showPassword)
      .toBe(true);


    component.togglePassword();

    expect(component.showPassword)
      .toBe(false);

  });

});