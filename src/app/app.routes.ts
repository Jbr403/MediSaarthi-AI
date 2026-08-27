import { Routes } from '@angular/router';

export const routes: Routes = [
  // 1. Welcome Page
  {
    path: '',
    loadComponent: () =>
      import('./pages/welcome/welcome').then(m => m.WelcomeComponent)
  },
  
  // DOCTOR PORTAL ROUTES
  {
    path: 'doctor/login',
    loadComponent: () =>
      import('./pages/doctor/login/doctor-login').then(m => m.DoctorLoginComponent)
  },
  {
    path: 'doctor/dashboard',
    loadComponent: () =>
      import('./pages/doctor/dashboard/dashboard').then(m => m.DoctorDashboardComponent)
  },
  {
    path: 'doctor/prescription-review',
    loadComponent: () =>
      import('./pages/doctor/prescription-review/prescription-review').then(m => m.PrescriptionReviewComponent)
  },
  {
    path: 'doctor/approval',
    loadComponent: () =>
      import('./pages/doctor/approval/approval').then(m => m.DoctorApprovalComponent)
  },

  // PATIENT PORTAL ROUTES
  {
    path: 'patient',
    loadComponent: () =>
      import('./pages/patient/home/home').then(m => m.PatientHomeComponent)
  },
  {
    path: 'patient/consult-doctor',
    loadComponent: () =>
      import('./pages/patient/home/home').then(m => m.PatientHomeComponent)
  },
  {
    path: 'patient/consult-doctor/choose-dept',
    loadComponent: () =>
      import('./pages/patient/DepartmentSelection/DepartmentSelection').then(m => m.DepartmentSelectionComponent)
  },
  {
    path: 'patient/consult-doctor/choose-dept/details',
    loadComponent: () =>
      import('./pages/patient/patient-details/patient-details').then(m => m.BasicDetailsComponent)
  },
  {
    path: 'patient/consult-doctor/choose-dept/details/prescription',
    loadComponent: () =>
      import('./pages/patient/prescription/prescription').then(m => m.PrescriptionUploadComponent)
  },
  {
    path: 'patient/consult-doctor/choose-dept/details/prescription/doctors',
    loadComponent: () =>
      import('./pages/doctor/schedule/schedule').then(m => m.DoctorScheduleComponent)
  },

  // Fallback
  {
    path: '**',
    redirectTo: ''
  }
];