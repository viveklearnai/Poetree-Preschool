// Fix: Replaced placeholder content with application routes.
import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ContactComponent } from './components/contact/contact.component';

export const APP_ROUTES: Routes = [
  { path: '', component: HomeComponent, title: 'Poetree Preschool' },
  { path: 'contact', component: ContactComponent, title: 'Contact Us | Poetree Preschool' },
  { path: '**', redirectTo: '', pathMatch: 'full' }
];