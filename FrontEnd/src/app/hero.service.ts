import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { heroApi } from './constants';

@Injectable({
  providedIn: 'root'
})
export class HeroService {

  constructor() { }
  readonly http = inject(HttpClient)

  get heroes() {
    return this.http.get<{ id: string, name: string }[]>(heroApi)
  }

  postHeroes(heros: { id: string, name: string }) {
    return this.http.post(heroApi, heros)
  }

  updateHero(hero: { id: string | null, name: string }) {
    return this.http.patch(`${heroApi}/${hero.id}`, { name: hero.name })
  }
}
