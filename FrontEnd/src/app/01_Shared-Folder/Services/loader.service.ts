import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {

  constructor() { }

  readonly loader = signal<boolean>(false)
  readonly loaderMsg = signal<string>('Please Wait While Loading')


  showLoader(): void {
    this.loader.set(true)
  }

  hideLoader(): void {
    this.loader.set(false)
  }
}
