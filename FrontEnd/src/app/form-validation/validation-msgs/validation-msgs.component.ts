import { Component, computed, inject, input } from '@angular/core';
import { AbstractControl, ControlContainer, NgControl } from '@angular/forms';

@Component({
  selector: 'app-validation-msgs',
  standalone: true,
  imports: [],
  templateUrl: './validation-msgs.component.html',
  styleUrl: './validation-msgs.component.less'
})
export class ValidationMsgsComponent {

  controls = input<AbstractControl | null>(null)
  errorMsgs = input<Record<string, string>>({})

  

  get errorMsg(): string {
    const control = this.controls();
    if (!control?.touched || !control.errors) {
      return '';
    }
    const firstKey = Object.keys(control.errors)[0];
    

    return this.errorMsgs()[firstKey]
      ?? `Missing message for ${firstKey}`;
  }

  /**
   *
   */
  constructor() {
    // super();

    // console.log(this.controls());


  }
  // controlErros = inject(NgControl)

  // getErrors(){

  //   this.controlErros.disabled
  //   this.controls.name
  // }

  // readonly controlContainer = inject(ControlContainer)
  // controlName = input.required<string>()

  // readonly control = computed(()=>{
  //   this.controlContainer.control?.get(this.controlName()) ?? null
  // })

}
