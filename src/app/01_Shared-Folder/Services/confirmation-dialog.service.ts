import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ConfirmationDialogService {

  constructor() { }

  showConfirmationDialog = signal<boolean>(false)
  confirmationAction = signal<boolean>(false)
}
