import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-patient-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './patient-details.html',
  styleUrls: ['./patient-details.scss']
})
export class BasicDetailsComponent {

  patientDetails = {
    fullName: '',
    age: null,
    gender: '',
    height: null,
    weight: null,
    contact: '',
    existingConditions: '',
    allergies: ''
  };

  constructor(private router: Router) {}

  goBack(): void {
    this.router.navigate(['/patient/consult-doctor/choose-dept']);
  }

onSubmit(): void {
    if (!this.patientDetails.fullName || !this.patientDetails.age || !this.patientDetails.gender) {
      alert('Please fill in the required fields (Name, Age, Gender).');
      return;
    }
    this.router.navigate(['/patient/consult-doctor/choose-dept/details/prescription']);
  }
}