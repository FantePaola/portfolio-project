import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-job-seeker-dashboard',
  templateUrl: './job-seeker-dashboard.component.html',
  styleUrls: ['./job-seeker-dashboard.component.scss'],
   imports: [CommonModule,FormsModule]
})
export class JobSeekerDashboardComponent {
  workType = '';
  hasCV = '';
  improveCV = '';
  newCV = '';
  cvText = '';
  cvUploaded = false;
  selectedField = '';
  gmail = '';

  jobFields = [
    'Marketing', 'Logistics & Transport', 'Banking & Finance', 'Accountancy',
    'Computer Science', 'Customer Service', 'Education', 'Engineering',
    'Healthcare', 'HR & Recruitment', 'Legal', 'Management', 'Media & Design',
    'Sales', 'Technology', 'Construction'
  ];

  constructor(private router: Router) {}

  onFileSelected(event: any): void {
    if (event.target.files.length > 0) {
      this.cvUploaded = true;
    }
  }

  selectField(field: string): void {
    this.selectedField = field;
  }

  submitApplication(): void {
    if (!this.gmail || !this.selectedField) {
      alert('Please complete all required fields.');
      return;
    }

    // Example placeholder logic
    console.log(`CV routed to ${this.selectedField} as a ${this.workType} worker. Gmail: ${this.gmail}`);
    alert(`Your application has been submitted for ${this.selectedField} as a ${this.workType} worker.`);

    // Navigate or reset as needed
    // this.router.navigate(['/confirmation']);
  }
}
