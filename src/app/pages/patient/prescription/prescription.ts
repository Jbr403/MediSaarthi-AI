import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-prescription-upload',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './prescription.html',
  styleUrl: './prescription.scss'
})
export class PrescriptionUploadComponent {
  isAnalyzing: boolean = false;
  analysisComplete: boolean = false;
  selectedFile: File | null = null;

  constructor(private router: Router) {}

  // Triggered when a file is selected
  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  goBack(): void {
    // Navigates back to the previous step (Patient Details)
    this.router.navigate(['/patient/consult-doctor/choose-dept/details']);
  }
  // Triggered when user clicks Upload & Analyze
  uploadAndAnalyze(): void {
    if (!this.selectedFile) return;
    this.isAnalyzing = true;
    
    // Simulate AI analysis delay
    setTimeout(() => {
      this.isAnalyzing = false;
      this.analysisComplete = true;
      // Navigate to doctor schedule or next step after a short pause
      this.router.navigate(['/patient/consult-doctor/choose-dept/details/prescription/doctors'], {
        queryParams: { isFirstVisit: false }
      });
    }, 2000);
  }
proceedToDoctors(): void {
    this.router.navigate(['/patient/consult-doctor/choose-dept/details/prescription/doctors'], {
      queryParams: { isFirstVisit: false }
    });
  }
  // Triggered when user skips (First Time Visitor)
  skipUpload(): void {
    this.router.navigate(['/patient/consult-doctor/choose-dept/details/prescription/doctors'], {
      queryParams: { isFirstVisit: 'true' }
    });
  }
}
