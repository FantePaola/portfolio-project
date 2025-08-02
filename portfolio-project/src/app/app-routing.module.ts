import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { WelcomeComponent } from './welcome/welcome.component';
import { HomeComponent } from './home/home.component';
import { RouterModule, Routes } from '@angular/router';
import { PortfolioComponent } from './portfolio/portfolio.component';
import { ResumeComponent } from './resume/resume.component';
import { ContactComponent } from './contact/contact.component';
import { JobSeekerDashboardComponent } from './job-seeker-dashboard/job-seeker-dashboard.component';
import { RecruiterDashboardComponent } from './recruiter-dashboard/recruiter-dashboard.component';
import { ProjectCardComponent } from './project-card/project-card.component';
import { RoleSelectionComponent } from './role-selection/role-selection.component';

const routes: Routes = [
  
  { path: '', component: WelcomeComponent },
  { path: 'select-role', component: RoleSelectionComponent },
  { path: 'recruiter-dashboard', component: RecruiterDashboardComponent }, // Example
  { path: 'jobseeker-dashboard', component: JobSeekerDashboardComponent },
  { path: 'home', component: HomeComponent },
  { path: 'Portfolio', component: PortfolioComponent },
  { path: 'resume', component: ResumeComponent },
  { path: 'contact', component:ContactComponent },
  //{path:'project-card', component: ProjectCardComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
