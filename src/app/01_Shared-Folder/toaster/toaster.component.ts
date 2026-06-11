import { Component, inject } from '@angular/core';
import { ToasterService } from '../Services/toaster.service';
import { ToastTypes } from '../Services/toast-types';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'toaster',
  standalone: true,
  imports: [UpperCasePipe],
  templateUrl: './toaster.component.html',
  styleUrl: './toaster.component.less'
})
export class ToasterComponent {

  toasterService = inject(ToasterService)
  toastTypes = ToastTypes

  /**
   *
   */
  constructor() {
    // super();
  }

}
