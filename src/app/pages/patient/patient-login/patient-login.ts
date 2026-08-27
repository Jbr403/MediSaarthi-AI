import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-patient-login',
  standalone: true,

 imports: [
  CommonModule,
  FormsModule
],

  templateUrl: './patient-login.html',
  styleUrl: './patient-login.scss'
})
export class PatientLoginComponent {

  // Login is shown first
  isLogin = true;

  // Password visibility
  showPassword = false;


  // Login information
  loginData = {

    email: '',

    password: ''

  };


  // Registration information
  registerData = {

    fullName: '',

    email: '',

    password: '',

    confirmPassword: '',

    termsAccepted: false

  };


  constructor(
    private router: Router
  ) {}


  // ==========================================
  // SHOW LOGIN
  // ==========================================

  showLogin(): void {

    this.isLogin = true;

  }


  // ==========================================
  // SHOW REGISTER
  // ==========================================

  showRegister(): void {

    this.isLogin = false;

  }


  // ==========================================
  // TOGGLE
  // ==========================================

  toggleAuthMode(): void {

    this.isLogin = !this.isLogin;

  }


  // ==========================================
  // PASSWORD
  // ==========================================

  togglePassword(): void {

    this.showPassword =
      !this.showPassword;

  }


  // ==========================================
  // LOGIN
  // ==========================================

  login(): void {

    console.log(
      'Patient Login'
    );

    console.log(
      'Email / Phone:',
      this.loginData.email
    );

    /*
      Backend authentication
      will be connected later.

      Successful login:

      → Patient Home
    */

    // Later:
    // this.router.navigate(['/patient/home']);

  }


  // ==========================================
  // REGISTER
  // ==========================================

  register(): void {

    if (
      this.registerData.password !==
      this.registerData.confirmPassword
    ) {

      alert(
        'Passwords do not match.'
      );

      return;

    }


    if (
      !this.registerData.termsAccepted
    ) {

      alert(
        'Please accept the Terms & Privacy Policy.'
      );

      return;

    }


    console.log(
      'Patient Registration'
    );

    console.log(
      'Name:',
      this.registerData.fullName
    );

    console.log(
      'Email / Phone:',
      this.registerData.email
    );

    /*
      Backend registration
      will be connected later.

      Successful registration:

      → Patient Home
    */

  }


  // ==========================================
  // FORGOT PASSWORD
  // ==========================================

  forgotPassword(): void {

    console.log(
      'Forgot Password clicked'
    );

  }


  // ==========================================
  // SOCIAL LOGIN
  // ==========================================

  socialLogin(
    provider: string
  ): void {

    console.log(
      'Social Login:',
      provider
    );

  }


  // ==========================================
  // BACK TO WELCOME
  // ==========================================

  goBack(): void {

    this.router.navigate([
      '/welcome'
    ]);

  }

}