import { afterNextRender, Component, DestroyRef, inject, viewChild, ViewChild, } from '@angular/core';
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router, RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./header/header.component";
import { FormControl, FormGroup, FormsModule, NgForm, Validators, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs';
import { json } from 'stream/consumers';
import { FormInputTypesComponent } from "./form-input-types/form-input-types.component";
import { LoaderComponent } from "./01_Shared-Folder/loader/loader.component";
import { LoaderService } from './01_Shared-Folder/Services/loader.service';
import { ToasterComponent } from "./01_Shared-Folder/toaster/toaster.component";
import { ConfirmationDialogComponent } from "./01_Shared-Folder/confirmation-dialog/confirmation-dialog.component";
import { ConfirmationDialogService } from './01_Shared-Folder/Services/confirmation-dialog.service';
import { NavigationComponent } from "./navigation/navigation.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FormsModule, ReactiveFormsModule, FormInputTypesComponent, LoaderComponent, ToasterComponent, ConfirmationDialogComponent, NavigationComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.less'
})
export class AppComponent {
  loaderService = inject(LoaderService)
  router = inject(Router)
  readonly confirmDialogService = inject(ConfirmationDialogService)
  title = 'angular-tour-of-heroes';
  // ever after refreshing we want to same some info so 
  formDetails = viewChild.required<NgForm>('myForm')
  detectionRef = inject(DestroyRef)


  constructor() {
    afterNextRender(() => {
      const savedUserName = window.localStorage.getItem('username')
      if (savedUserName) {
        const retrivedUserName = JSON.parse(savedUserName)
        setTimeout(() => {
          this.formDetails().controls['username'].setValue(retrivedUserName.username)
          // this.formDetails().setValue({
          //   username: retrivedUserName.username,
          //   password : ''
          // })
        }, 1);
      }

      const subricption = this.formDetails()?.valueChanges?.pipe(debounceTime(500)).subscribe({
        next: (x) => {
          window.localStorage.setItem('username', JSON.stringify({ username: x.username }))
        }
      })

      this.detectionRef.onDestroy(() => subricption?.unsubscribe())


    })

    this.router.events.subscribe(x=>{
      if (x instanceof NavigationStart) {
        this.loaderService.showLoader()
      }
      if (x instanceof NavigationEnd || NavigationCancel || NavigationError) {
        setTimeout(() => {
        this.loaderService.hideLoader()
          
        }, 1000);
      }
    })
    

  }

  getFormDetails(details: NgForm) {
    if (details.form.invalid) {
      console.log('Please enter the details properly');
      return
    }
    console.log(details.form.value.username, details.form.value.password);

  }


  formGroup = new FormGroup({
    email: new FormControl('', [Validators.required,Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  })

  getReactiveFormValues() {
    if (this.formGroup.invalid) {
      return
    }
    const email = this.formGroup.value.email
    const password = this.formGroup.value.password
    console.log(email, password);
  }

  get passwordDetails() {
    return (this.formGroup.controls.password.invalid 
      && this.formGroup.controls.password.touched 
      && this.formGroup.controls.password.dirty)
  }

    get emailValidation() {
    return (this.formGroup.controls.email.invalid 
      && this.formGroup.controls.email.touched 
      && this.formGroup.controls.email.dirty)
  }

  formReset(){
    this.formGroup.reset()
  }

  finalFormGroup = new FormGroup({
    name: new FormGroup({
      firstName : new FormControl('',{validators:[Validators.required]}),
    }),
    contactnumber : new FormControl('',{validators :[Validators.required]})

  })

  getData(){
    console.log(this.finalFormGroup.value);
    
  }


}
