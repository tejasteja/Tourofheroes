import { Component, inject, signal } from '@angular/core';
import { HeroService } from '../../hero.service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-heroes',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './heroes.component.html',
  styleUrls: ['./heroes.component.less','../tour-of-heroes-global-styles.less']
})
export class HeroesComponent {
  readonly heroService = inject(HeroService)
  readonly heroList = signal<{ id: string, name: string }[]>([])

  constructor() {
    this.heroService.heroes.subscribe({
      next: (res) => {
        this.heroList.set(res)
      }, error(err) {
        throw err
      },
    })
  }

}
