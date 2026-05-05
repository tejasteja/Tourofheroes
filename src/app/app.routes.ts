import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { HerosComponent } from './heros/heros.component';
import { FormValidationComponent } from './form-validation/form-validation.component';

export const routes: Routes = [
    { path: '', component: DashboardComponent, pathMatch: 'full' },
    { path: 'dashboard', component: DashboardComponent },
    { path: 'heroes', component: HerosComponent },
    { path: 'form-validation', component: FormValidationComponent },
];
