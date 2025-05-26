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

@NgModule({
  declarations: [],
  imports: [
    BrowserModule,PortfolioComponent,ResumeComponent,ContactComponent,
    HomeComponent,
    TooltipModule.forRoot(),
    AppComponent,
    AppRoutingModule // <-- Add AppComponent here inside imports
  ],
  //bootstrap: [AppComponent]

})
export class AppModule { }
bootstrapApplication(AppComponent);
