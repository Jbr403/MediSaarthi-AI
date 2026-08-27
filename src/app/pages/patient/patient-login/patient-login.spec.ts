import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import {
  PatientLoginComponent
} from './patient-login';

import {
  provideRouter
} from '@angular/router';


describe('PatientLoginComponent', () => {

  let component: PatientLoginComponent;

  let fixture:
    ComponentFixture<PatientLoginComponent>;


  beforeEach(async () => {

    await TestBed.configureTestingModule({

      imports: [
        PatientLoginComponent
      ],

      providers: [
        provideRouter([])
      ]

    }).compileComponents();


    fixture =
      TestBed.createComponent(
        PatientLoginComponent
      );


    component =
      fixture.componentInstance;


    await fixture.whenStable();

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

  it('should select patient login data', () => {

    component.loginData.email =
      'patient@example.com';

    component.loginData.password =
      'password123';


    expect(
      component.loginData.email
    ).toBe(
      'patient@example.com'
    );


    expect(
      component.loginData.password
    ).toBe(
      'password123'
    );

  });


  it('should store registration data', () => {

    component.registerData.fullName =
      'Test Patient';

    component.registerData.email =
      'patient@example.com';


    expect(
      component.registerData.fullName
    ).toBe(
      'Test Patient'
    );


    expect(
      component.registerData.email
    ).toBe(
      'patient@example.com'
    );

  });


  it('should run login without errors', () => {

    expect(() => {

      component.login();

    }).not.toThrow();

  });


  it('should run social login without errors', () => {

    expect(() => {

      component.socialLogin(
        'Google'
      );

    }).not.toThrow();

  });


  it('should run forgot password without errors', () => {

    expect(() => {

      component.forgotPassword();

    }).not.toThrow();

  });

});