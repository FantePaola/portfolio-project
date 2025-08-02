import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { AppComponent } from './app.component';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { HomeComponent } from './home/home.component';
import { PortfolioComponent } from './portfolio/portfolio.component';
import { ResumeComponent } from './resume/resume.component';
import { ContactComponent } from './contact/contact.component';
import { ProjectCardComponent } from './project-card/project-card.component';
import {ModalModule} from 'ngx-bootstrap/modal';
import { RecruiterDashboardComponent } from './recruiter-dashboard/recruiter-dashboard.component';
import { FieldSelectionComponent } from './field-selection/field-selection.component';
import { WelcomeComponent } from './welcome/welcome.component';


@NgModule({
  declarations: [],
  imports: [
    BrowserModule,PortfolioComponent,ResumeComponent,ContactComponent, AppRoutingModule,
    WelcomeComponent,
    HomeComponent,
    TooltipModule.forRoot(),
    AppComponent,
    AppRoutingModule ,// <-- Add AppComponent here inside imports
    ModalModule.forRoot(),
    RecruiterDashboardComponent,
    FieldSelectionComponent
  ],
  //bootstrap: [AppComponent]

})
export class AppModule { }
bootstrapApplication(AppComponent);
