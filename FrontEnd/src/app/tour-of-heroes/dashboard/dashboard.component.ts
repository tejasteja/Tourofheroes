import { Component, inject, signal } from '@angular/core';
import { HeroService } from '../../hero.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls:['./dashboard.component.less','../tour-of-heroes-global-styles.less']
})
export class DashboardComponent {

  readonly heroesService = inject(HeroService)
  readonly herolist = signal<{ id: string, name: string }[]>([])
  readonly router = inject(Router)
  /**
   *
   */
  constructor() {
    // super();

    this.heroesService.heroes.subscribe({
      next: (res) => {
        this.herolist.set(res)
      },error:(err)=>{
        console.error(err)
      }
    })

  }

}
