import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-role-selection',
  templateUrl: './role-selection.component.html',
  styleUrls: ['./role-selection.component.scss']
})
export class RoleSelectionComponent {
  constructor(private router: Router) {}

  selectRole(role: 'recruiter' | 'jobseeker') {
    if (role === 'recruiter') {
      this.router.navigate(['/recruiter-dashboard']); // or form
    } else {
      this.router.navigate(['/jobseeker-dashboard']); // or CV upload
    }
  }
}