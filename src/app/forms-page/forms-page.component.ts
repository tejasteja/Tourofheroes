import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from "@angular/router";

@Component({
  selector: 'forms-page',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  templateUrl: './forms-page.component.html',
  styleUrl: './forms-page.component.less'
})
export class FormsPageComponent {

  formsPagePath: { title: string, path: string }[] = [
    { title: 'Login Page', path: 'login-page' }
  ]

}
