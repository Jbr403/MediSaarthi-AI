import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-doctor-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DoctorDashboardComponent {
  
  // Statistics summary data matching your workflow
  stats = [
    { label: 'Total Patients', value: 128, icon: '👥', color: 'blue' },
    { label: 'Cases Completed', value: 94, icon: '🟢', color: 'green' },
    { label: 'Pending Review', value: 21, icon: '🟡', color: 'yellow' },
    { label: 'Urgent Cases', value: 13, icon: '🔴', color: 'red' },
    { label: 'AI Reports Generated', value: 116, icon: '🤖', color: 'purple' },
    { label: 'Reports Edited', value: 32, icon: '✏️', color: 'orange' },
    { label: 'Prescriptions Approved', value: 94, icon: '✅', color: 'teal' }
  ];

  // Recent patients list queue
  recentPatients = [
    { id: 1, name: 'Rahul', age: 24, department: 'General Med.', status: 'Pending', statusClass: 'pending' },
    { id: 2, name: 'Priya', age: 31, department: 'ENT', status: 'Approved', statusClass: 'approved' },
    { id: 3, name: 'Amit', age: 45, department: 'General Med.', status: 'Review', statusClass: 'review' }
  ];

  constructor(private router: Router) {}

  // Action triggered when clicking a patient row to review their profile & AI report
  selectPatient(patient: any): void {
    this.router.navigate(['/doctor/prescription-review'], {
      queryParams: { 
        patientName: patient.name, 
        age: patient.age, 
        dept: patient.department 
      }
    });
  }
}