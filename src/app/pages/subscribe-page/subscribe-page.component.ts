import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../core/services/user.service';
import { User } from '../../models/user.model';
import { Router } from '@angular/router';

@Component({
    selector: 'app-subscribe-page',
    templateUrl: './subscribe-page.component.html',
    styleUrl: './subscribe-page.component.scss',
    standalone: false
})
export class SubscribePageComponent implements OnInit {
  subscribeForm!: FormGroup;
  mail!: AbstractControl;
  password!: AbstractControl;
  confirmPassword!: AbstractControl;
  invalidMessageDisplayed: boolean = false;
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.subscribeForm = new FormGroup({
      mail: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(6)]),
      confirmPassword: new FormControl('', Validators.required),
    });
    this.mail = this.subscribeForm.get('mail')!;
    this.password = this.subscribeForm.get('password')!;
    this.confirmPassword = this.subscribeForm.get('confirmPassword')!;
  }

  displayInvalidMessage(): void {
    this.invalidMessageDisplayed = true;
  }

  onSubmitSubscribeForm(): void {
    // Reset error states
    this.invalidMessageDisplayed = false;
    this.errorMessage = '';

    // Validate form
    if (!this.subscribeForm.valid) {
      this.invalidMessageDisplayed = true;
      this.errorMessage = 'אנא מלא את כל השדות הנדרשים';
      return;
    }

    // Check password confirmation
    if (this.password.value !== this.confirmPassword.value) {
      this.invalidMessageDisplayed = true;
      this.errorMessage = 'הסיסמאות אינן תואמות';
      return;
    }

    // Create user object
    const newUser: User = {
      mail: this.mail.value,
      password: this.password.value,
    };

    // Check if user already exists
    if (this.userService.isUserSubscribed(newUser)) {
      this.invalidMessageDisplayed = true;
      this.errorMessage = 'משתמש עם כתובת מייל זו כבר קיים במערכת';
      return;
    }

    // Start loading state
    this.isLoading = true;

    try {
      // Add user to the system
      this.userService.addSubscribedUser(newUser);

      // Automatically log in the new user
      this.userService.logInUser(newUser);

      // Success - user will be redirected by logInUser method
      console.log('User registered and logged in successfully');
    } catch (error) {
      this.invalidMessageDisplayed = true;
      this.errorMessage = 'אירעה שגיאה בעת ההרשמה. אנא נסה שוב';
      this.isLoading = false;
    }
  }

  // Helper methods for template validation
  isFieldInvalid(fieldName: string): boolean {
    const field = this.subscribeForm.get(fieldName);
    return field ? field.invalid && (field.dirty || field.touched) : false;
  }

  getFieldError(fieldName: string): string {
    const field = this.subscribeForm.get(fieldName);
    if (field && field.errors) {
      if (field.errors['required']) {
        return 'שדה זה הוא חובה';
      }
      if (field.errors['email']) {
        return 'כתובת מייל לא תקינה';
      }
      if (field.errors['minlength']) {
        return 'הסיסמה חייבת להכיל לפחות 6 תווים';
      }
    }
    return '';
  }

  // Check if passwords match for real-time validation
  passwordsMatch(): boolean {
    if (!this.password?.value || !this.confirmPassword?.value) {
      return true; // Don't show error until both fields have values
    }
    return this.password.value === this.confirmPassword.value;
  }
}
