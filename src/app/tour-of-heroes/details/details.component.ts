import { Location, UpperCasePipe } from '@angular/common';
import { Component, inject, OnInit, output, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HeroService } from '../../hero.service';
import { FormControl, FormGroup, FormsModule, Validators, ReactiveFormsModule } from "@angular/forms";
import { ToasterService } from '../../01_Shared-Folder/Services/toaster.service';
import { ToastTypes } from '../../01_Shared-Folder/Services/toast-types';
import { ConfirmationDialogService } from '../../01_Shared-Folder/Services/confirmation-dialog.service';
import { ConfirmationDialogComponent } from "../../01_Shared-Folder/confirmation-dialog/confirmation-dialog.component";

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, UpperCasePipe, ConfirmationDialogComponent],
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.less', '../tour-of-heroes-global-styles.less']
})
export class DetailsComponent implements OnInit {
  readonly location = inject(Location)
  readonly actietedRoute = inject(ActivatedRoute)
  readonly heroService = inject(HeroService)
  readonly toasterService = inject(ToasterService)
  readonly confirmDialogService = inject(ConfirmationDialogService)
  readonly id = signal<string | null>('')
  readonly heroDetails = signal<{ id: string, name: string } | undefined>(undefined)
  readonly confirmationAction = output<boolean>()
  isEdit = signal<boolean>(false)

  ngOnInit(): void {
    const id = this.actietedRoute.snapshot.paramMap.get('id') ?? null

    this.id.set(id)

    this.heroService.heroes.subscribe({
      next: (res) => {
        const hero = res.find((x) => { return x.id === this.id() })
        this.heroDetails.set(hero)

        this.heroData.patchValue({
          heroName: hero?.name
        })
      }, error: (err) => {
        console.error(err)
      }
    })

    if (this.confirmDialogService.confirmationAction()) {
      console.log('function triggered');

    }

  }
  /**
   *
   */
  constructor() {
    // super();
  }

  heroData = new FormGroup({
    heroName: new FormControl(this.heroDetails()?.name, [Validators.required])
  })

  getBack() {
    this.location.back()
  }

  saveDetails() {
    const payload = { id: this.id(), name: this.heroData.value.heroName ?? '' }
    this.heroService.updateHero(payload).subscribe({
      next: (res) => {
        this.toasterService.showToaster(ToastTypes.SUCCESS, 'User Changed Successfully')
      }, error: (err) => {
        this.toasterService.showToaster(ToastTypes.ERROR, 'Did not Save the user')
        console.error(err)
      }
    })
    this.isEdit.set(false)
  }

  deleteUser(event: boolean) {
    if (event) {
      console.log(event);
      // console.log(crypto.randomUUID(),crypto.getRandomValues,crypto.subtle);
      
    }

  }




}
