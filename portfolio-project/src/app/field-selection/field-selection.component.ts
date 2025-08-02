import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Add this to use ngModel

@Component({
  selector: 'app-field-selection',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './field-selection.component.html',
  styleUrls: ['./field-selection.component.scss'],
})
export class FieldSelectionComponent {
  searchTerm: string = '';

  fieldsByCategory = [
    {
     category: 'Business & Management',
    fields: [
      'Marketing',
      'Sales',
      'Commerce and Trade',
      'Procurement and Supply Chain',
      'Banking and Finance',
      'Accountancy',
      'Human Resources',
      'Project Management',
      'Public Administration',
      'Administrative Assistants',
      'Customer Service Representatives',
      'Legal and Compliance',
      'Real Estate',
      'Insurance',
    ],
  },
  {
    category: 'Technology & IT',
    fields: [
      'Computer Science',
      'Software Engineers and Developers',
      'Digital Marketing Specialists',
      'IT Support and Network Administrators',
      'Database Administrators',
      'Cybersecurity',
      'Artificial Intelligence and Machine Learning',
      'Data Science and Analytics',
      'Blockchain and Cryptocurrency',
      'Gaming and Game Development',
      'Quality Assurance and Testing',
      'Technical Writing and Documentation',
    ],
  },
  {
    category: 'Engineering & Industry',
    fields: [
      'Engineering',
      'Construction',
      'Manufacturing',
      'Automotive',
      'Mining',
      'Energy and Utilities',
      'Aviation and Aerospace',
      'Marine and Shipping',
    ],
  },
  {
    category: 'Healthcare & Science',
    fields: [
      'Healthcare',
      'Pharmaceuticals and Biotechnology',
      'Environmental Science and Sustainability',
      'Research and Development',
    ],
  },
  {
    category: 'Creative & Media',
    fields: [
      'Media and Entertainment',
      'Fashion and Design',
      'Photography and Videography',
      'Arts and Culture',
    ],
  },
  {
    category: 'Education & Social',
    fields: [
      'Education',
      'Social Work',
      'NGO and Aid Sector',
      'Translation and Interpretation',
    ],
  },
  {
    category: 'Other Sectors',
    fields: [
      'Logistics and Transport',
      'Agriculture',
      'Tourism and Hospitality',
      'Telecommunications',
      'Food and Beverage',
      'Fitness and Sports',
      'Call Center Operations',
      'Event Management',
      'Architecture',
      'E-commerce and Retail',
      'Law',
    ],
  },
];
    // Add the other categories as you already did...
  

  // ✅ Filter the fields by search term
  get filteredFieldsByCategory() {
    if (!this.searchTerm) return this.fieldsByCategory;

    const term = this.searchTerm.toLowerCase();

    return this.fieldsByCategory
      .map((category) => ({
        category: category.category,
        fields: category.fields.filter((field) =>
          field.toLowerCase().includes(term)
        ),
      }))
      .filter((category) => category.fields.length > 0);
  }

  selectField(field: string) {
    console.log('Selected Field:', field);
    // Add your logic here
  }

  onFileSelected(event: any): void {
    if (event.target.files.length > 0) {
      this.cvUploaded = true;
    }
  }

  cvUploaded: boolean | undefined;
}