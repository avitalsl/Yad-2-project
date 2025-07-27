import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-subscribe-page',
  templateUrl: './subscribe-page.component.html',
  styleUrl: './subscribe-page.component.scss'
})
export class SubscribePageComponent implements OnInit {
  subscribeForm: FormGroup | any
  mail: AbstractControl | any
  password: AbstractControl | any
  confirmPassword: AbstractControl | any
  invalidMessageDisplayed: boolean = false

  constructor(private userService: UserService, private router: Router) { }

  ngOnInit(): void {
    this.subscribeForm = new FormGroup({
      mail: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required),
      confirmPassword: new FormControl('', Validators.required)
    })
    this.mail = this.subscribeForm.get('mail')
    this.password = this.subscribeForm.get('password')
    this.confirmPassword = this.subscribeForm.get('confirmPassword')
  }

  displayInvalidMessage(){

  }

  onSubmitSubscribeForm(user = {mail: this.mail.value, password: this.password.value, confirmPassword: this.confirmPassword.value}) {
    if (!this.subscribeForm.valid) this.invalidMessageDisplayed = true;
    if (this.password.value !== this.confirmPassword.value) {
      this.invalidMessageDisplayed = true;
      return;
    }
    // Here you would typically call a subscribe/register method
    // For now, we'll use similar logic to login
    if (this.userService.isUserSubscribed(user)) {
      this.userService.logInUser(user);
      this.invalidMessageDisplayed = false;
    } else {
      this.invalidMessageDisplayed = true;
    }
  }
}
