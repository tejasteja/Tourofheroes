import { inject, Injectable } from '@angular/core';
import { apiUrl } from './constants';
import { HttpClient } from '@angular/common/http';
import { heroDetails } from './hero';

@Injectable({
  providedIn: 'root'
})
export class StudentDetailsService {

  constructor() { }
  readonly http = inject(HttpClient)

  get studentData() {
    return this.http.get(apiUrl)
  }

  postHeroData(heroDetails: heroDetails) {
    return this.http.post(apiUrl, heroDetails)
  }

}
