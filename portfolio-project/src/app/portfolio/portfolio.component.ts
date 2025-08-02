import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectCardComponent } from '../project-card/project-card.component';
import { Title } from '@angular/platform-browser';

// Define Tag enum with associated colors
export enum Tag {
  ANGULAR = 'Angular',
  TYPESCRIPT = 'TypeScript',
  //ANGULAR = 'ANGULAR',
  //TYPESCRIPT = 'TYPESCRIPT',
  REACT = 'REACT',
  NODEJS = 'NODEJS',
  PYTHON = 'PYTHON',
  CSHARP = 'CSHARP',
  ASPNET = 'ASPNET',
  JAVASCRIPT = 'JAVASCRIPT',
  JAVA = 'JAVA'
  // Add more tags as needed
}

// Create a function to get color for each tag
export function getTagColor(tag: Tag): string {
  const tagColors: Record<Tag, string> = {
    [Tag.ANGULAR]: '#dd0031',    // Angular red
    [Tag.TYPESCRIPT]: '#3178c6',
    [Tag.JAVA]: '#3178c6',
    [Tag.CSHARP]: '#3178c6',
    [Tag.JAVASCRIPT]: '#3178c6',
    [Tag.PYTHON]: '#3178c6',
    [Tag.NODEJS]: '#3178c6',
    [Tag.ASPNET]: '#3178c6',
    [Tag.REACT]: '#3178c6'
    // TypeScript blue
    // Add colors for other tags
  };
  return tagColors[tag] || '#6c757d'; // default color
}

interface Project {
  id: number;
  name: string;
  summary: string;
  description: string;
  projectlink: string;
  pictures: string[];
  tags: Tag[];  // Changed to Tag[] to use the enum
}

@Component({
  selector: 'app-portfolio',
  //standalone: true,
  imports: [CommonModule, ProjectCardComponent],
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.scss']
})
export class PortfolioComponent {

  projects: Project[] = [
    {id: 0, name: "Sample Python Project", pictures: ["../../assets/logic.jpg"], projectlink: "//www.github.com", summary: "Python project that analyzes stock market data.", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.", tags: [Tag.PYTHON]},
    {id: 1, name: "Sample Angular App", pictures:  ["../../assets/logic.jpg"], projectlink: "//www.github.com", summary: "Fullstack web app developed using Angular and Node.JS", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.", tags: [Tag.ANGULAR, Tag.TYPESCRIPT, Tag.NODEJS]},
    {id: 2, name: "Sample .Net App", pictures: ["../../assets/logic.jpg"], projectlink: "//www.github.com", summary: "Fullstack web app developed using React and ASP.NET", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.", tags: [Tag.REACT ,Tag.CSHARP, Tag.ASPNET]},
    {id: 3, name: "Web API Project", pictures: ["../../assets/logic.jpg"], projectlink: "//www.github.com", summary: "Web API Project that was developed for a class project.", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.", tags: [Tag.CSHARP, Tag.ASPNET]},
    {id: 4, name: "Chrome Extension", pictures:  ["../../assets/logic.jpg"], projectlink: "//www.github.com", summary: "Developed a chrome extension that tracks the prices of furniture.", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.", tags: [Tag.JAVASCRIPT]},
    {id: 5, name: "Mobile App", pictures:  ["../../assets/logic.jpg"], projectlink: "//www.github.com", summary: "Mobile app developed in java that tracks the departure and arrival of trains.", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.", tags: [Tag.JAVA]}
  ];
  constructor(private titleService: Title) {
    this.titleService.setTitle('John Doe - Portfolio');
  }
}
