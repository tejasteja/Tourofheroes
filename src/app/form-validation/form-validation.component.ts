import { Component, inject } from '@angular/core';
import { FormValidationInputsComponent } from "./form-validation-inputs/form-validation-inputs.component";
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, PatternValidator, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { ValidationMsgsComponent } from "./validation-msgs/validation-msgs.component";
import { formaValidation } from '../constants';
import { StudentDetailsService } from '../student-details.service';

export function noLeadingSpaceValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value
    if (!value) {
      return null
    }
    return value.startsWith(' ') ? { leadingSpace: 'true' } : null
  }
}

export function noFirstZeroInContactNumber(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value

    if (!value) {
      return null
    }

    return value.startsWith('0') ? { firstZero: 'true' } : null
  }
}

@Component({
  selector: 'form-validation',
  standalone: true,
  imports: [FormValidationInputsComponent, ReactiveFormsModule, ValidationMsgsComponent],
  templateUrl: './form-validation.component.html',
  styleUrl: './form-validation.component.less'
})
export class FormValidationComponent {

  myform = inject(FormBuilder)
  readonly formApi = inject(StudentDetailsService)

  defaultForm = new FormGroup({
    name: new FormGroup({
      firstName: new FormControl('', [Validators.required, Validators.pattern(/^[A-Za-z ]+$/), noLeadingSpaceValidator()]),
      middleName: new FormControl('', [Validators.pattern(/^[A-Za-z ]+$/),noLeadingSpaceValidator()]),
      lastName: new FormControl('', [Validators.required, Validators.pattern(/^[A-Za-z ]+$/),noLeadingSpaceValidator()])
    }),
    address: new FormGroup({
      doornumber: new FormControl('', [Validators.required, Validators.pattern(/^[A-Za-z0-9# ](?:[A-Za-z0-9# ]*[A-Za-z0-9#])?$/),noLeadingSpaceValidator()]),
      main: new FormControl('', [Validators.required, Validators.pattern(/^[A-Za-z0-9 ]+$/),noLeadingSpaceValidator()]),
      cross: new FormControl('', [Validators.required, Validators.pattern(/^[A-Za-z0-9 ]+$/),noLeadingSpaceValidator()]),
      landmark: new FormControl('', [Validators.required, Validators.pattern(/^[A-Za-z]+$/),noLeadingSpaceValidator()]),
      floornumber: new FormControl('', [Validators.required, Validators.pattern(/^[A-Za-z0-9]+$/),noLeadingSpaceValidator()]),
      pincode: new FormControl('', [Validators.required, Validators.pattern(/^[1-9][0-9]{5}$/),noLeadingSpaceValidator()]),
    }),
    contactnumber: new FormControl('', [Validators.required, Validators.pattern(/^[1-9]\d*$/),noLeadingSpaceValidator(), Validators.minLength(10), noFirstZeroInContactNumber()])
  })

  /**
   *
   */
  constructor() {
   
  }

  getFormValues() {
    this.defaultForm.markAllAsTouched()
    
    if (this.defaultForm.valid) {
      console.log(this.defaultForm.value, 'after validation');
      this.formApi.postFormValidation(this.defaultForm.value).subscribe({
        next:(res)=>{
          console.log('success',res);
        },error:(err)=>{
          throw err
        }
      })
    }

  }

  resetForm() {
    this.defaultForm.reset()
  }



}
