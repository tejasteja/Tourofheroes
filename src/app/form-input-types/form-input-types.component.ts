import { Component, input } from '@angular/core';

@Component({
  selector: 'form-input-type',
  standalone: true,
  imports: [],
  templateUrl: './form-input-types.component.html',
  styleUrl: './form-input-types.component.less'
})
export class FormInputTypesComponent {
  labelText = input<string>()
  inputType = input<string>()
  placeHolderText = input<string>()
  inputId = input<string>()
}
