import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
 protected name = "Please Fill The Details";
 protected imageUrl="Images/Screenshot 2025-09-08 113420.png"
 protected username='';
 protected email='';
 protected  address='';
 protected Name = signal ('Krishna');

}
