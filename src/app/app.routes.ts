import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'welcome',
    pathMatch: 'full'
  }, // <--- Comma required here
  {
    path: 'welcome',
    loadComponent: () =>
      import('./pages/welcome/welcome')
        .then(m => m.WelcomeComponent)
  }, // <--- Comma required here
  {
    path: 'patient/login',
    loadComponent: () =>
      import('./pages/patient/patient-login/patient-login')
        .then(m => m.PatientLoginComponent)
  }, // <--- Comma required here
  {
    path: 'doctor/login',
    loadComponent: () =>
      import('./pages/doctor/login/doctor-login')
        .then(m => m.DoctorLoginComponent)
  }
];