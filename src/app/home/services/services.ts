import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
 services: string[] = [
    'General Health Check-ups',
    'Specialist Consultations',
    'Diagnostic Tests & Lab Services',
    'Child & Family Healthcare',
    'Preventive Care & Vaccinations'
  ];
}
