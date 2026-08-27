import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './welcome.html',
  styleUrl: './welcome.scss'
})
export class WelcomeComponent {
  selectedLanguage = 'English';
  selectedUserType = 'patient';

  // Constructor should only handle dependency injection
  constructor(private router: Router) {}

  changeLanguage(): void {
    console.log('Selected Language:', this.selectedLanguage);
  }

  selectUserType(type: string): void {
    this.selectedUserType = type;
  }

  // This handles both Patient and Doctor routing based on selection
  getStarted(): void {
    if (this.selectedUserType === 'patient') {
      this.router.navigate(['/patient']);
    } else if (this.selectedUserType === 'doctor') {
      this.router.navigate(['/doctor/login']);
    }
  }
}