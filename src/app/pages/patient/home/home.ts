import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-patient-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class PatientHomeComponent {

  constructor(private router: Router) {}

  goBack(): void {
    this.router.navigate(['/']);
  }

  bookConsultation(): void {
    // Flows into department selection
    this.router.navigate(['/patient/consult-doctor/choose-dept']);
  }

  openAiChat(): void {
    this.router.navigate(['/patient']);
  }
}