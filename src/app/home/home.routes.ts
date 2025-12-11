import { Routes } from '@angular/router';
import { Home } from './home';
import { Services } from './services/services';
import { Hero } from './hero/hero';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    children: [
      { path: 'hero', component: Hero },
      { path: 'services', component: Services },
    ],
  },
];