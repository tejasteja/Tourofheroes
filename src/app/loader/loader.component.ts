import { Component, inject } from '@angular/core';
import { LoaderService } from '../loader.service';
import { BackdropComponent } from "../backdrop/backdrop.component";

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [BackdropComponent],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.less'
})
export class LoaderComponent {

  loaderService = inject(LoaderService)

}
