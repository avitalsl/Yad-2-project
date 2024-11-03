import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent implements OnInit {
  loginForm: FormGroup | any
  mail: AbstractControl | any
  password: AbstractControl | any
  invalidMessageDisplayed: boolean = true

  ngOnInit(): void {
    this.loginForm = new FormGroup({
      mail: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required)
    })
    this.mail = this.loginForm.get('mail')
    this.password = this.loginForm.get('password')
  }

  displayInvalidMessage(){

  }

  onSubmitLoginForm(){
    
  }
}
