import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { HerosComponent } from './heros/heros.component';
import { FormValidationComponent } from './form-validation/form-validation.component';
import { FormsPageComponent } from './forms-page/forms-page.component';
import { LoginPageComponent } from './forms-page/login-page/login-page.component';
import { TourOfHeroesComponent } from './tour-of-heroes/tour-of-heroes.component';
import { DashboardComponent as tourOfHeroesDashBoard } from './tour-of-heroes/dashboard/dashboard.component';
import { HeroesComponent as tourOfHeroesHeroes } from './tour-of-heroes/heroes/heroes.component';
import { DetailsComponent } from './tour-of-heroes/details/details.component';

export const routes: Routes = [
    { path: '', component: DashboardComponent, pathMatch: 'full' },
    {
        path: 'tour-of-heroes', component: TourOfHeroesComponent, children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            {
                path: 'dashboard', children: [
                    { path: '', component: tourOfHeroesDashBoard },
                    { path: ':id', component: DetailsComponent }
                ]
            },
            {
                path: 'heroes', children: [
                    { path: '', component: tourOfHeroesHeroes },
                    { path: ':id', component: DetailsComponent }
                ]
            },
            { path: 'heroes/:id', component: DetailsComponent },
        ]
    },
    { path: 'dashboard', component: DashboardComponent },
    { path: 'heroes', component: HerosComponent },
    { path: 'form-validation', component: FormValidationComponent },
    {
        path: 'forms-page', component: FormsPageComponent, children: [
            { path: 'login-page', component: LoginPageComponent }

        ]
    },
];
