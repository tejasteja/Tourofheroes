import { Injectable, signal } from '@angular/core';
import { Toast } from './toast';
import { ToastTypes } from './toast-types';

@Injectable({
  providedIn: 'root'
})
export class ToasterService {

  constructor() { }

  toaster = signal<boolean>(false)
  toasterMsg = signal<Toast | undefined>(undefined)

  showToaster(type: ToastTypes, msg: string) {
    this.toaster.set(true)
    this.toasterMsg.set({ toastType: type, msg: msg })

    setTimeout(() => {
      this.toaster.set(false)
    }, 5000);
  }

}
