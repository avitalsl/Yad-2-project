import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../core/services/user.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent implements OnInit {
  loginForm: FormGroup | any
  mail: AbstractControl | any
  password: AbstractControl | any
  invalidMessageDisplayed: boolean = false
  /* isUserSubscribed: boolean = false */

  constructor(private userService: UserService, private router: Router) { }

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

  onSubmitLoginForm(user = {mail: this.mail.value, password: this.password.value}) {
    if (!this.loginForm.valid) this.invalidMessageDisplayed = true;
    if (this.userService.isUserSubscribed(user)) {
      this.userService.logInUser(user);
      this.invalidMessageDisplayed = false;
    } else {
      this.invalidMessageDisplayed = true;
    }
  }
}
