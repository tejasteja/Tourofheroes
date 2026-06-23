import { Location } from '@angular/common';
import { Component, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'Navigation',
  standalone: true,
  imports: [],
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.less'
})
export class NavigationComponent {

  readonly location = inject(Location)
  readonly router = inject(Router)
  theme :'light' | 'dark' = 'light' 

  /**
   *
   */
  constructor() {
    this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe((event : any)=>{
      console.log(event.urlAfterRedirects);
    })
    
  }

  getBack() {
    // if (this.canGoBAck) {
      // }
      console.log(this.location);
      
      
        // return this.location.back();
    
    
  }

  toggle(){
    this.theme = this.theme === 'light' ? 'dark': 'light'
    document.documentElement.setAttribute('data-theme',this.theme)
  }

}
