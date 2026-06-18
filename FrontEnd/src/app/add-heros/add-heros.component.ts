import { Component, inject, output } from '@angular/core';
import { BackdropComponent } from "../backdrop/backdrop.component";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import { basePage } from '../basePage';

@Component({
  selector: 'add-heros',
  standalone: true,
  imports: [BackdropComponent, ReactiveFormsModule],
  templateUrl: './add-heros.component.html',
  styleUrl: './add-heros.component.less'
})
export class AddHerosComponent extends basePage {

  addHeroes: FormGroup
  fb = inject(FormBuilder)
  hideDialog = output<boolean>()


  /**
   *
   */
  constructor() {
    super();
    this.addHeroes = this.fb.group({
      name: ['', [Validators.required]],
      dateOfBirth: ['', [Validators.required]],
      designation: ['', [Validators.required, Validators.minLength(5)]],
      contactNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    })

  }

  addHero() {
    console.log(this.addHeroes);

    if (this.addHeroes.invalid) {
      alert('please check the required field')

      return
    }
    // this.loaderService.showLoader()
    const name = this.addHeroes.value.name.slice(0, 3)
    const dob = new Date(this.addHeroes.value.dateOfBirth)
    const year = dob.getFullYear()
    const id = name + year;
    const payLoad = {
      heroId: id, ...this.addHeroes.value
    }
    this.postData(payLoad).subscribe({
      next: (res) => {
        console.log('success', res);
      }, error: (err) => {
        console.log(err);
      }
    })
    console.log(this.addHeroes.value);
    setTimeout(() => {
      // this.loaderService.hideLoader()
      this.hideDialog.emit(false)
    }, 3000)

  }

  closeDialog() {
    this.hideDialog.emit(false)
  }

  isRequired(formControlName: string) {
    return this.addHeroes.get(formControlName)?.hasValidator(Validators.required) ?? false
  }

  showRequireerror(formControlName: string) {
    return this.addHeroes.get(formControlName)
  }

}
