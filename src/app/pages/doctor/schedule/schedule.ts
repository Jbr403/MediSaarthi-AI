import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-doctor-schedule',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './schedule.html',
  styleUrls: ['./schedule.scss']
})
export class DoctorScheduleComponent implements OnInit {
  
  selectedDepartment: string = '';
  isFirstVisit: string = 'false'; // <-- 1. ADD THIS PROPERTY HERE
  doctors: any[] = [];

  // Mapped doctors for all 20 departments (keeping your existing dictionary intact)
  allDoctors: { [key: string]: any[] } = {
    'general-medicine': [
      { id: 1, name: 'Dr. Sukamal Das', specialty: 'Senior Consultant Physician', timing: '09:00 AM - 01:00 PM', days: 'Mon - Sat', available: true },
      { id: 2, name: 'Dr. Randeep Huda', specialty: 'General Practitioner', timing: '02:00 PM - 06:00 PM', days: 'Mon - Fri', available: true }
    ],
    'pediatrics': [
      { id: 3, name: 'Dr. Sarah Jain', specialty: 'Paediatrician & Child Specialist', timing: '10:00 AM - 02:00 PM', days: 'Mon - Sat', available: true },
      { id: 4, name: 'Dr. Devi Prasad Sethi', specialty: 'Neonatologist', timing: '03:00 PM - 07:00 PM', days: 'Tue - Sun', available: false }
    ],
    'dermatology': [
      { id: 5, name: 'Dr. Amar Agarwal', specialty: 'Consultant Dermatologist', timing: '09:00 AM - 01:00 PM', days: 'Mon, Wed, Fri', available: true },
      { id: 6, name: 'Dr. Naresh Tiwari', specialty: 'Cosmetic Dermatologist', timing: '02:00 PM - 05:00 PM', days: 'Tue - Sat', available: true }
    ],
    'ent': [
      { id: 7, name: 'Dr. Richa Sharma', specialty: 'ENT Surgeon', timing: '10:00 AM - 01:00 PM', days: 'Mon - Fri', available: true },
      { id: 8, name: 'Dr. Ranveer kapoor', specialty: 'Otolaryngologist', timing: '02:00 PM - 06:00 PM', days: 'Mon - Sat', available: false }
    ],
    'orthopedics': [
      { id: 9, name: 'Dr. sharukh khan', specialty: 'Orthopedic Surgeon', timing: '09:00 AM - 02:00 PM', days: 'Mon - Sat', available: true },
      { id: 10, name: 'Dr. Alan Grant', specialty: 'Joint Replacement Specialist', timing: '03:00 PM - 07:00 PM', days: 'Wed - Sun', available: true }
    ],
    'gynecology': [
      { id: 11, name: 'Dr. Diana Prince', specialty: 'Obstetrician & Gynaecologist', timing: '09:00 AM - 01:00 PM', days: 'Mon - Fri', available: true },
      { id: 12, name: 'Dr. Rachel Green', specialty: 'Women Health Specialist', timing: '02:00 PM - 06:00 PM', days: 'Mon - Sat', available: true }
    ],
    'cardiology': [
      { id: 13, name: 'Dr. Stephen Strange', specialty: 'Senior Interventional Cardiologist', timing: '10:00 AM - 03:00 PM', days: 'Mon - Fri', available: true },
      { id: 14, name: 'Dr. Christine Palmer', specialty: 'Cardiologist', timing: '03:30 PM - 07:00 PM', days: 'Mon - Sat', available: false }
    ],
    'neurology': [
      { id: 15, name: 'Dr. Michael Chen', specialty: 'Chief Neurologist', timing: '09:00 AM - 01:00 PM', days: 'Wed - Sun', available: true },
      { id: 16, name: 'Dr. Lisa Wong', specialty: 'Consultant Neurologist', timing: '02:00 PM - 06:00 PM', days: 'Tue - Sat', available: true }
    ],
    'gastroenterology': [
      { id: 17, name: 'Dr. Bruce Banner', specialty: 'Gastroenterologist & Hepatologist', timing: '10:00 AM - 02:00 PM', days: 'Mon - Sat', available: true },
      { id: 18, name: 'Dr. Betty Ross', specialty: 'Clinical Nutritionist & GI Specialist', timing: '02:30 PM - 06:00 PM', days: 'Mon - Fri', available: true }
    ],
    'ophthalmology': [
      { id: 19, name: 'Dr. Nick Fury', specialty: 'Senior Eye Surgeon', timing: '09:00 AM - 01:00 PM', days: 'Mon - Fri', available: true },
      { id: 20, name: 'Dr. Maria Hill', specialty: 'Ophthalmologist', timing: '02:00 PM - 06:00 PM', days: 'Mon - Sat', available: true }
    ],
    'dentistry': [
      { id: 21, name: 'Dr. John Watson', specialty: 'Dental Surgeon & Orthodontist', timing: '09:30 AM - 01:30 PM', days: 'Mon - Sat', available: true },
      { id: 22, name: 'Dr. Molly Hooper', specialty: 'Maxillofacial Surgeon', timing: '02:30 PM - 06:30 PM', days: 'Tue - Sun', available: true }
    ],
    'psychiatry': [
      { id: 23, name: 'Dr. Hannibal Lecter', specialty: 'Senior Psychiatrist & Therapist', timing: '11:00 AM - 04:00 PM', days: 'Mon - Fri', available: true },
      { id: 24, name: 'Dr. Beverly Katz', specialty: 'Mental Health Counselor', timing: '04:30 PM - 08:00 PM', days: 'Sat - Sun', available: false }
    ],
    'pulmonology': [
      { id: 25, name: 'Dr. Jack Ryan', specialty: 'Pulmonologist & Chest Physician', timing: '09:00 AM - 01:00 PM', days: 'Mon - Sat', available: true },
      { id: 26, name: 'Dr. Cathy Muller', specialty: 'Respiratory Specialist', timing: '02:00 PM - 06:00 PM', days: 'Mon - Fri', available: true }
    ],
    'nephrology': [
      { id: 27, name: 'Dr. Arthur Pendelton', specialty: 'Senior Nephrologist', timing: '10:00 AM - 02:00 PM', days: 'Mon - Fri', available: true },
      { id: 28, name: 'Dr. Gwen Stacy', specialty: 'Renal Specialist', timing: '02:30 PM - 06:30 PM', days: 'Wed - Sun', available: true }
    ],
    'urology': [
      { id: 29, name: 'Dr. Tony Stark', specialty: 'Urological Surgeon', timing: '09:00 AM - 01:00 PM', days: 'Mon - Thu', available: true },
      { id: 30, name: 'Dr. Pepper Potts', specialty: 'Consultant Urologist', timing: '02:00 PM - 06:00 PM', days: 'Fri - Sun', available: false }
    ],
    'dermatology-cosmetic': [
      { id: 31, name: 'Dr. Susan Storm', specialty: 'Cosmetologist & Laser Specialist', timing: '10:00 AM - 03:00 PM', days: 'Mon - Sat', available: true }
    ],
    'oncology': [
      { id: 32, name: 'Dr. Reed Richards', specialty: 'Medical Oncologist', timing: '09:00 AM - 02:00 PM', days: 'Mon - Fri', available: true },
      { id: 33, name: 'Dr. Sue Storm', specialty: 'Radiation Oncologist', timing: '03:00 PM - 06:00 PM', days: 'Tue - Sat', available: true }
    ],
    'endocrinology': [
      { id: 34, name: 'Dr. Peter Parker', specialty: 'Endocrinologist & Diabetologist', timing: '09:00 AM - 01:00 PM', days: 'Mon - Sat', available: true }
    ],
    'rheumatology': [
      { id: 35, name: 'Dr. Matt Murdock', specialty: 'Rheumatologist', timing: '10:00 AM - 02:00 PM', days: 'Mon - Fri', available: true }
    ],
    'default': [
      { id: 36, name: 'Dr. James Wilson', specialty: 'Senior Consultant Physician', timing: '09:00 AM - 01:00 PM', days: 'Mon - Sat', available: true },
      { id: 37, name: 'Dr. Emily Blunt', specialty: 'General Specialist', timing: '02:00 PM - 06:00 PM', days: 'Mon - Fri', available: true }
    ]
  };

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const rawDept = params['dept'] || 'default';
      this.selectedDepartment = rawDept.toLowerCase().trim();
      
      // 2. CAPTURE THE FIRST VISIT FLAG FROM THE URL
      this.isFirstVisit = params['isFirstVisit'] || 'false';
      
      this.doctors = this.allDoctors[this.selectedDepartment] || this.allDoctors['default'];
    });
  }

  goBack(): void {
    this.router.navigate(['/patient/consult-doctor/choose-dept/details/prescription']);
  }

  bookSlot(doctor: any): void {
    if (!doctor.available) {
      alert('Doctor is currently unavailable.');
      return;
    }
    
    alert(`Successfully booked appointment with ${doctor.name} (${doctor.specialty})! A hardcopy of your report will be given upon visit.`);
    
    // 3. FORWARD THE FIRST VISIT STATUS WHEN NAVIGATING AWAY (Optional: pass to dashboard or doctor review view)
    this.router.navigate(['/patient'], {
      queryParams: { 
        doctor: doctor.name, 
        dept: this.selectedDepartment, 
        isFirstVisit: this.isFirstVisit 
      }
    });
  }
}