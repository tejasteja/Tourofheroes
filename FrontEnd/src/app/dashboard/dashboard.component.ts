import { Component, signal } from '@angular/core';
import { AddHerosComponent } from "../add-heros/add-heros.component";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [AddHerosComponent, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.less'
})
export class DashboardComponent {

  addHero = signal<boolean>(false)
  hideDialog(event: boolean) {
    this.addHero.set(event)
  }
}
