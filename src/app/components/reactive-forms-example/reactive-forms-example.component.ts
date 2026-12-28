import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormArray, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { REGEX_PATTERNS } from 'src/app/validations/regex';

@Component({
  selector: 'app-reactive-forms-example',
  templateUrl: './reactive-forms-example.component.html',
  styleUrls: ['./reactive-forms-example.component.scss']
})
export class ReactiveFormsExampleComponent implements OnInit {
  signUpForm!: FormGroup;
  hide = true;
  confirmPasswordErrorStateMatcher: ErrorStateMatcher = {
    isErrorState: (control) => !!(
      control &&
      (control.invalid || this.signUpForm?.hasError('passwordMismatch')) &&
      (control.touched || control.dirty)
    )
  };

  genderArr: string[] = ["male", "female", "other"];
  countries: string[] = ["India", "Dubai", "Bangkok", "Austrelia", "USA", "UK"]
  constructor() { }

  ngOnInit(): void {
    this.createSignupForm();
    this.currAddValid();
    this.patchCurrentAddress();
    this.getAndAddDependent();
    this.passwordHandler();

  }


  createSignupForm() {
    this.signUpForm = new FormGroup({
      username: new FormControl(null, [
        Validators.required,
        Validators.minLength(4),
        Validators.maxLength(16),
        Validators.pattern(REGEX_PATTERNS.username)
      ]),
      email: new FormControl(null, [Validators.required, Validators.pattern(REGEX_PATTERNS.email)]),
      employeeId: new FormControl(null, [Validators.required, Validators.pattern(REGEX_PATTERNS.employeeId)]),
      gender: new FormControl('male'),
      address: new FormGroup({
        currentAddress: new FormGroup({
          country: new FormControl("India", [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          city: new FormControl(null, [Validators.required]),
          pincode: new FormControl(null, [Validators.required])
        }),

        permenantAddress: new FormGroup({
          country: new FormControl("India", [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          city: new FormControl(null, [Validators.required]),
          pincode: new FormControl(null, [Validators.required])
        }),
      }),
      isPerSameAsCurr: new FormControl({ value: false, disabled: true }),
      skills: new FormArray([
        new FormControl(null, [Validators.required])
      ]),

      dependents: new FormArray([]),

      password: new FormControl(null, [Validators.required, Validators.minLength(6),
      Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/)]),
      confirmPassword : new FormControl({value : null, disabled: true}, [Validators.required])
    }, { validators: this.passwordsMatchValidator })
  }

  get f() {
    return this.signUpForm.controls;
  }

  get getSkill() {
    return this.signUpForm.get('skills') as FormArray;
  }


  currAddValid(): void {
    let currAdd = this.signUpForm.get('address')?.get('currentAddress');
    let isSameAsCurr = this.signUpForm.get('isPerSameAsCurr');
    currAdd?.valueChanges
      .subscribe(() => {
        if (currAdd?.valid) {
          this.signUpForm.get('isPerSameAsCurr')?.enable();

        } else {
          isSameAsCurr?.disable();
          isSameAsCurr?.reset();
        }
      })
  }

  patchCurrentAddress() {
    let currAdd = this.signUpForm.get('address')?.get('currentAddress');
    let perAdd = this.signUpForm.get('address')?.get('permenantAddress');
    let isSame = this.signUpForm.get('isPerSameAsCurr');
    isSame?.valueChanges
      .subscribe(val => {
        if (val) {
          perAdd?.patchValue(currAdd?.value);
          perAdd?.disable();
        } else {
          perAdd?.enable()
        }
      })
  }
  onSignUp(): void {
    if (this.signUpForm.invalid) {
      this.signUpForm.markAllAsTouched();
      return;
    }

    console.log('Sign-up form is valid and ready to submit.');
  }

  addSkill(): void {
    if (this.getSkill.length >= 5) {
      return;
    }

    this.getSkill.push(new FormControl(null, [Validators.required]));
  }

  removeSkill(index: number) {
    this.getSkill.removeAt(index);
  }

  

  get getDependents() {
    return this.signUpForm.get('dependents') as FormArray;
  }

  getAndAddDependent() {
    let dep = new FormGroup({
      name: new FormControl(null, [Validators.required]),
      citizen: new FormControl("India", [Validators.required]),
      relationship: new FormControl(null, [Validators.required]),
      travellingWithYou: new FormControl("yes", { nonNullable: true, validators: [Validators.required] })
    })

    this.getDependents.push(dep);
  }

  removeDependet(index: number) {
    this.getDependents.removeAt(index);
  }

  get password(){
    return this.signUpForm.get('password') as FormControl;
  }

  get confirmPassword(){
    return this.signUpForm.get('confirmPassword') as FormControl;
  }

  passwordHandler(){
    this.password.valueChanges.subscribe(value => {
      if(this.password.valid){
        this.confirmPassword.enable();
      }else{
        this.confirmPassword.disable();
        this.confirmPassword.reset();
      }
    })
  }


  passwordsMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;

    if (!password || !confirmPassword || password === confirmPassword) {
      return null;
    }

    return { passwordMismatch: true };
  }


}
