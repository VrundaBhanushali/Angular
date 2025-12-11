import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
@Component({
  selector: 'app-overview',
  imports: [],
  templateUrl: './overview.html',
  styleUrl: './overview.css',
})
export class Overview {
 constructor(private router: Router) {}    // ✅ Only one constructor

  goToSettings() {
    this.router.navigate(['/dashboard/setting']);   // navigate to the Settings route
  }

  goToProfile() {
    this.router.navigate(['/dashboard/profile']);   // navigate to the Profile route
  }
}
