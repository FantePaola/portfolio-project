import { Component,Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tag, getTagColor } from '../_models/Tag';
import { BsModalRef,BsModalService } from 'ngx-bootstrap/modal';


interface Project {
  id: number;
  name: string;
  summary: string;
  description: string;
  projectlink: string;
  pictures: string[];
  tags: string[];
  // Add other fields your project needs
}
@Component({
  selector: 'app-project-card',
  //standalone: true,
  imports: [CommonModule],
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.scss'
})
export class ProjectCardComponent {
  [x: string]: any;
  @Input() project = {} as Project;
  getTagColor(tag: string): string {
    return getTagColor(tag as Tag); // Type assertion
  }
  /*bsModalRef?: BsModalRef;

  constructor(private modalService: BsModalService) {

  }

  OpenProjectModal() {
    this.bsModalRef = this.modalService.show(ProjectCardComponent);
  }*/
}


