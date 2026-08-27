import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-prescription-review',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './prescription-review.html',
  styleUrl: './prescription-review.scss'
})
export class PrescriptionReviewComponent implements OnInit {
  patientName: string = 'Rahul';
  department: string = 'General Medicine';
  isFirstVisit: boolean = false;
  aiDiagnosis: string = 'Preliminary analysis indicates normal vitals with mild seasonal allergy symptoms.';
  medicines: Array<{ name: string; dosage: string }> = [
    { name: 'Cetirizine 10mg', dosage: '1 tablet daily for 5 days' },
    { name: 'Paracetamol 650mg', dosage: 'As needed for fever' }
  ];

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.patientName = params['patientName'] || 'Rahul';
      this.department = params['dept'] || 'General Medicine';
      // Checks if the 'isFirstVisit' query param is passed as 'true'
      this.isFirstVisit = params['isFirstVisit'] === 'true';
    });
  }

  approvePrescription(): void {
    // Navigate to the digital approval and signature page
    this.router.navigate(['/doctor/approval'], {
      queryParams: {
        patientName: this.patientName,
        dept: this.department,
        status: 'Correct'
      }
    });
  }
}