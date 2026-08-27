import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-department-selection',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './departmentSelection.html',
  styleUrls: ['./departmentSelection.scss']
})
export class DepartmentSelectionComponent {

  departments = [
    { id: 'general', name: 'General Medicine', icon: '🩺', desc: 'Fever, cold, infections & general health' },
    { id: 'pediatrics', name: 'Pediatrics', icon: '👶', desc: 'Medical care for infants, children & teens' },
    { id: 'dermatology', name: 'Dermatology', icon: '✨', desc: 'Skin, hair, nail conditions & allergies' },
    { id: 'ent', name: 'ENT', icon: '👂', desc: 'Ear, nose, throat & sinus disorders' },
    { id: 'orthopedics', name: 'Orthopedics', icon: '🦴', desc: 'Bones, joints, muscles & sports injuries' },
    { id: 'gynecology', name: 'Gynecology', icon: '🌸', desc: 'Women’s health & reproductive care' },
    { id: 'cardiology', name: 'Cardiology', icon: '❤️', desc: 'Heart conditions, blood pressure & chest pain' },
    { id: 'neurology', name: 'Neurology', icon: '🧠', desc: 'Brain, spine, nerves, headaches & seizures' },
    { id: 'gastroenterology', name: 'Gastroenterology', icon: '🥗', desc: 'Stomach, digestion, liver & gut health' },
    { id: 'ophthalmology', name: 'Ophthalmology', icon: '👁️', desc: 'Eye care, vision testing & eye disorders' },
    { id: 'dentistry', name: 'Dentistry', icon: '🦷', desc: 'Dental care, teeth cleaning & oral hygiene' },
    { id: 'psychiatry', name: 'Psychiatry & Mental Health', icon: '🧘', desc: 'Anxiety, depression, stress & mental wellness' },
    { id: 'pulmonology', name: 'Pulmonology', icon: '🫁', desc: 'Lungs, breathing issues, asthma & cough' },
    { id: 'urology', name: 'Urology', icon: '💧', desc: 'Urinary tract, kidney stones & prostate care' },
    { id: 'endocrinology', name: 'Endocrinology', icon: '⚡', desc: 'Diabetes, thyroid disorders & hormonal balance' },
    { id: 'nephrology', name: 'Nephrology', icon: '🧪', desc: 'Kidney diseases, dialysis & renal care' },
    { id: 'oncology', name: 'Oncology', icon: '🎗️', desc: 'Cancer screening, tumor care & oncology support' },
    { id: 'rheumatology', name: 'Rheumatology', icon: '🛡️', desc: 'Arthritis, joint inflammation & auto-immune care' },
    { id: 'physiotherapy', name: 'Physiotherapy', icon: '🏃', desc: 'Rehabilitation, posture correction & physical therapy' },
    { id: 'general-surgery', name: 'General Surgery', icon: '🔪', desc: 'Surgical consultations & pre/post-op checks' }
  ];

  selectedDepartment: string = '';

  constructor(private router: Router) {}

  goBack(): void {
    this.router.navigate(['/patient']);
  }

selectDepartment(deptId: string): void {
  this.selectedDepartment = deptId;
  this.router.navigate(['/patient/consult-doctor/choose-dept/details'], { 
    queryParams: { dept: deptId } 
  });
}
}