import { afterNextRender, Component, DestroyRef, inject, viewChild, ViewChild, } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./header/header.component";
import { LoaderComponent } from "./loader/loader.component";
import { FormControl, FormGroup, FormsModule, NgForm, Validators, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs';
import { json } from 'stream/consumers';
import { FormInputTypesComponent } from "./form-input-types/form-input-types.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, LoaderComponent, FormsModule, ReactiveFormsModule, FormInputTypesComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.less'
})
export class AppComponent {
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
    contactnumber : new FormGroup('',{validators :[Validators.required]})

  })

  getData(){
    console.log(this.finalFormGroup.value.contactnumber);
    
  }


}
