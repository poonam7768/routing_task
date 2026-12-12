import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CustomRegex } from 'src/app/const/validators';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignupComponent implements OnInit {

  signUpForm !: FormGroup
  constructor() { }

  ngOnInit(): void {
    this.createSignUpForm()
  // console.log(this.signUpForm)
  }

  createSignUpForm(){
    this.signUpForm = new FormGroup(
      {
        username : new FormControl(null,
          [
            Validators.required,
            Validators.minLength(5),
            Validators.maxLength(12),
            Validators.pattern(CustomRegex.username)
          ]),
        email: new FormControl(null,
          [
            Validators.required,
            Validators.pattern(CustomRegex.email)
        ])
    }
  )

  }

onSignUpForm(){
  console.log(this.signUpForm.value)
   console.log(this.signUpForm)
}

 get f(){
    return this.signUpForm.controls
}

}




