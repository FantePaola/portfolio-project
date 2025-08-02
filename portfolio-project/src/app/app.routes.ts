import { Routes } from '@angular/router';
import { WelcomeComponent } from './welcome/welcome.component';
import { HomeComponent } from './home/home.component';
import { PortfolioComponent } from './portfolio/portfolio.component';
import { ResumeComponent } from './resume/resume.component';
import { ContactComponent } from './contact/contact.component';
import { ProjectCardComponent } from './project-card/project-card.component';
import { RoleSelectionComponent } from './role-selection/role-selection.component';
import { RecruiterDashboardComponent } from './recruiter-dashboard/recruiter-dashboard.component';
import { JobSeekerDashboardComponent } from './job-seeker-dashboard/job-seeker-dashboard.component';
import { FieldSelectionComponent } from './field-selection/field-selection.component';


export const routes: Routes = [
 { path: '', component: WelcomeComponent }, // Redirect root to home
  {path: 'Welcome',component: WelcomeComponent},
  { path: 'select-role', component: RoleSelectionComponent },
  { path: 'recruiter-dashboard', component: RecruiterDashboardComponent }, // Example
  { path: 'jobseeker-dashboard', component: JobSeekerDashboardComponent },
  {path: 'field-selection', component:FieldSelectionComponent},
  { path: 'home', component: HomeComponent },
  { path: 'portfolio', component: PortfolioComponent },
  { path: 'resume', component: ResumeComponent },
  { path: 'contact', component: ContactComponent },
  //{path:'project-card', component: ProjectCardComponent}
  //{ path: '**', redirectTo: 'home' } // Redirect unknown paths to home
];
