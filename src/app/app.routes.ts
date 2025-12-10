import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { About } from './about/about';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { Pagenotfound} from './pagenotfound/pagenotfound';
export const routes: Routes = [
    { path: 'home',component: Home},
    { path:'about', component: About},
    { path:'contact',component: Contact },
     { path:'**',component:Pagenotfound},
    { path:'',redirectTo:'home', pathMatch:'full'}
   
   
];

