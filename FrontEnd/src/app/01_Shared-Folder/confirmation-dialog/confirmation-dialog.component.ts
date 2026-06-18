import { Component, inject, input, output } from '@angular/core';
import { ConfirmationDialogService } from '../Services/confirmation-dialog.service';
import { LoaderService } from '../Services/loader.service';

@Component({
  selector: 'confirmation-dialog',
  standalone: true,
  imports: [],
  templateUrl: './confirmation-dialog.component.html',
  styleUrl: './confirmation-dialog.component.less'
})
export class ConfirmationDialogComponent {

  readonly confirmDialogService = inject(ConfirmationDialogService)
  readonly loaderService = inject(LoaderService)
  confirmAction = output<boolean>()
  confirmDialogMsg = input<string>('Are You Sure want To delete User ?')

  confirmDelete() {
    this.confirmDialogService.confirmationAction.set(true)
    this.confirmAction.emit(true)
    this.loaderService.showLoader()
    this.loaderService.loaderMsg.set('Please Wait While We Perform Action')
    setTimeout(() => {
      this.loaderService.hideLoader()
      this.confirmDialogService.showConfirmationDialog.set(false)
    }, 3000);

  }

}
