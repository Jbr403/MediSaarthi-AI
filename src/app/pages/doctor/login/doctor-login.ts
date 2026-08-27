import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-doctor-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './doctor-login.html',
  styleUrl: './doctor-login.scss'
})
export class DoctorLoginComponent {

  // Login / Register
  isLogin = true;

  // Password visibility
  showPassword = false;


  // ==========================================
  // LOGIN DATA
  // ==========================================

  loginData = {

    doctorId: '101',

    password: 'abc@12'

  };


  // ==========================================
  // REGISTER DATA
  // ==========================================

  registerData = {

    fullName: '',

    doctorId: '',

    email: '',

    password: '',

    confirmPassword: '',

    termsAccepted: false

  };


  constructor(
    private router: Router
  ) {}


  // ==========================================
  // LOGIN
  // ==========================================

  showLogin(): void {

    this.isLogin = true;

  }


  // ==========================================
  // REGISTER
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
  // DOCTOR LOGIN
  // ==========================================

 login(): void {
    console.log('Doctor Login');
    console.log('Doctor ID:', this.loginData.doctorId);

    // Simple validation check before routing
    if (!this.loginData.doctorId || !this.loginData.password) {
      alert('Please enter both Doctor ID and Password.');
      return;
    }

    // 🚀 Successfully route to the Doctor Dashboard
    this.router.navigate(['/doctor/dashboard']);
  }


  // ==========================================
  // DOCTOR REGISTER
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
      'Doctor Registration'
    );

    console.log(
      'Doctor Name:',
      this.registerData.fullName
    );

    console.log(
      'Doctor ID:',
      this.registerData.doctorId
    );

    console.log(
      'Email:',
      this.registerData.email
    );

  }


  // ==========================================
  // FORGOT PASSWORD
  // ==========================================

  forgotPassword(): void {

    console.log(
      'Doctor Forgot Password'
    );

  }


  // ==========================================
  // SOCIAL LOGIN
  // ==========================================

  socialLogin(
    provider: string
  ): void {

    console.log(
      'Doctor Social Login:',
      provider
    );

  }


  // ==========================================
  // BACK
  // ==========================================

  goBack(): void {

    this.router.navigate([
      '/welcome'
    ]);

  }

}