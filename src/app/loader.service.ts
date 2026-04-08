import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {

  constructor() { }
  loader = signal<boolean>(false)

  showLoader() {
    return this.loader.set(true)
  }

  hideLoader() {
    return this.loader.set(false)
  }

}
