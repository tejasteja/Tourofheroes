import { Component, inject, signal } from '@angular/core';
import { LoaderService } from '../Services/loader.service';

@Component({
  selector: 'loader',
  standalone: true,
  imports: [],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.less'
})
export class LoaderComponent {
  readonly loaderService = inject(LoaderService)
}
