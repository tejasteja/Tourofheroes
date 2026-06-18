import { Component } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-tour-of-heroes',
  standalone: true,
  imports: [RouterLink, RouterOutlet, RouterLinkActive],
  templateUrl: './tour-of-heroes.component.html',
  styleUrls:['./tour-of-heroes.component.less','./tour-of-heroes-global-styles.less','../01_Shared-Folder/colors-fonts.less']
})
export class TourOfHeroesComponent {
  
}
