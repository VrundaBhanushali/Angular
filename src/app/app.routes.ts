import { Routes } from '@angular/router';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Dashboard } from './dashboard/dashboard';
import { Overview } from './dashboard/overview/overview';
import { Profile } from './dashboard/profile/profile';
import { Setting } from './dashboard/setting/setting';
import { Pagenotfound } from './pagenotfound/pagenotfound';

export const routes: Routes = [
  {
    path: 'home',
    loadChildren: () =>
      import('./home/home.routes').then(m => m.routes),
  },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  {
    path: 'dashboard',
    component: Dashboard,
    children: [
      { path: 'overview', component: Overview },
      { path: 'setting', component: Setting },
      { path: 'profile', component: Profile },
      { path: '', redirectTo: 'overview', pathMatch: 'full' },
    ],
  },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', component: Pagenotfound },
];
