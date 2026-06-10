import { Component, forwardRef, input } from '@angular/core';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from "@angular/forms";

@Component({
  selector: 'form-input-type',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './form-input-types.component.html',
  styleUrl: './form-input-types.component.less',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FormInputTypesComponent),
      multi: true
    }
  ]
})
export class FormInputTypesComponent implements ControlValueAccessor {
  labelText = input<string>()
  inputType = input<string>()
  placeHolderText = input<string>()
  inputId = input<string>()

  inputValue: any = '';
  disabled: boolean = false;

  onChange = (value: any) => { };
  onTouched = () => { };

  writeValue(value: any): void {
    this.inputValue = value;
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {

    this.onTouched = ()=>{
      console.log('this function is triggering');
      fn()
    }
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  handleInput(event: any) {
    const value = event.target.value;
    this.inputValue = value;
    this.onChange(value)
  }

  testingBlur(){
    console.log('testing blur');
    
  }

  testingFocus(){
    console.log('testing focus');
    
  }

  testingClick(){
    console.log('testing Click');
    
  }
}
