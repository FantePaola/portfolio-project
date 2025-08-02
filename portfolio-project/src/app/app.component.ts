import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { setTheme } from 'ngx-bootstrap/utils'; // <-- import setTheme
import { HeaderComponent } from './header/header.component';  // Adjust path as necessary
import { NavComponent } from './nav/nav.component';
//import { ProjectCardComponent } from "./project-card/project-card.component";

@Component({
  selector: 'app-root',
  //standalone: true,
  imports: [RouterOutlet, HeaderComponent, NavComponent],  // Add these components here
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'portfolio-project';
   constructor() {
    setTheme('bs5');
}
}





