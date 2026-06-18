import { Component, forwardRef, input } from '@angular/core';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'form-validation-inputs',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './form-validation-inputs.component.html',
  styleUrl: './form-validation-inputs.component.less', providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FormValidationInputsComponent),
      multi: true
    }
  ]
})
export class FormValidationInputsComponent implements ControlValueAccessor {
  inputType = input<string>()
  inputLabel = input.required<string>()
  inputId = input.required<string>()
  placeHolder = input<string>('Placeholder Text')
  required = input<boolean>(false)

  value: any = ''
  onchange = (fn: any) => { }
  ontouched = () => { }

  isdisabled: boolean = false;

  writeValue(obj: any): void {
    this.value = obj;
  }

  registerOnChange(fn: any): void {
    this.onchange = fn;
  }

  registerOnTouched(fn: any): void {
    this.ontouched = fn
  }

  setDisabledState(isDisabled: boolean): void {
    this.isdisabled = isDisabled;
  }

  onChange(event: any) {
    const value = event.target.value
    this.value = value;
    this.onchange(value)
    this.ontouched()
  }

  testingBlur(){
    console.log('testing blur');
    
  }
}
