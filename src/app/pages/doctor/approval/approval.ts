import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-doctor-approval',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './approval.html',
   styleUrls: ['./approval.scss'] 
})

export class DoctorApprovalComponent implements OnInit {
  patientName: string = 'Rahul';
  department: string = 'General Medicine';
  reviewStatus: string = 'Correct';
  doctorName: string = 'Dr. James Wilson';
  digitalPin: string = '';
  isSigned: boolean = false;

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.patientName = params['patientName'] || 'Rahul';
      this.department = params['dept'] || 'General Medicine';
      this.reviewStatus = params['status'] || 'Correct';
    });
  }

  // Simulate signing with a secure PIN or digital stamp
  signPrescription(): void {
    if (!this.digitalPin || this.digitalPin.length < 4) {
      alert('Please enter a valid 4-digit secure doctor approval PIN.');
      return;
    }
    this.isSigned = true;
    alert('Digital Signature Applied Successfully! Report is now ready.');
  }

  printHardCopy(): void {
    window.print();
  }

  goToDashboard(): void {
    this.router.navigate(['/doctor/dashboard']);
  }
}