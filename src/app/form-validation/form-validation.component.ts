import { Component, inject } from '@angular/core';
import { FormValidationInputsComponent } from "./form-validation-inputs/form-validation-inputs.component";
import { FormArray, FormBuilder, FormControl, FormGroup, PatternValidator, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'form-validation',
  standalone: true,
  imports: [FormValidationInputsComponent, ReactiveFormsModule],
  templateUrl: './form-validation.component.html',
  styleUrl: './form-validation.component.less'
})
export class FormValidationComponent {

  myform = inject(FormBuilder)

  defaultForm = new FormGroup({
    name: new FormGroup({
      firstName: new FormControl('', [Validators.required, Validators.pattern(/^[A-Za-z]+$/)]),
      middleName: new FormControl('', [Validators.required, Validators.pattern(/^[A-Za-z]+$/)]),
      lastName: new FormControl('', [Validators.required, Validators.pattern(/^[A-Za-z]+$/)])
    }),
    address: new FormGroup({
      doornumber: new FormControl('', [Validators.required]),
      main: new FormControl('', [Validators.required]),
      cross: new FormControl('', [Validators.required]),
      landmark: new FormControl('', [Validators.required]),
      floornumber: new FormControl('', [Validators.required]),
      pincode: new FormControl('', [Validators.required, Validators.pattern(/^[1-9][0-9]{5}$/)]),
    }),
    contactnumber: new FormControl('', [Validators.required])
  })

  /**
   *
   */
  constructor() {
    //  this.defaultForm = new FormGroup({
    //   name : new FormArray({
    //     firstName : new FormControl()
    //   })
    //  })
  }

  getFormValues() {
    console.log(this.defaultForm.value);

  }

  resetForm() {
    this.defaultForm.reset()
  }

}
