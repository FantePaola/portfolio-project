import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-recruiter-dashboard',
  templateUrl: './recruiter-dashboard.component.html',
   imports: [CommonModule, FormsModule],
  styleUrls: ['./recruiter-dashboard.component.scss']
})
export class RecruiterDashboardComponent {
  recruiterType: string = '';
  person = {
    fullName: '',
    email: '',
    phone: '',
    field: ''
  };

  organization = {
    name: '',
    email: '',
    phone: '',
    sector: '',
    positions: 0
  };
  constructor(private router: Router) {}

  selectRecruiterType(type: string) {
    this.recruiterType = type;
  }

  submitPersonForm() {
    console.log('Person Recruiter Form Submitted:', this.person);

    // ✅ Redirect to Field Selection page
    this.router.navigate(['/field-selection']);
  }

  submitOrganizationForm() {
    console.log('Organization Recruiter Form Submitted:', this.organization);

    // ✅ Redirect to Field Selection page
    this.router.navigate(['/field-selection']);
  }
}


