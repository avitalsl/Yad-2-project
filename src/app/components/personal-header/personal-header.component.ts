import { UserService } from '../../core/services/user.service';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
    selector: 'app-personal-header',
    templateUrl: './personal-header.component.html',
    styleUrl: './personal-header.component.scss',
    standalone: false
})
export class PersonalHeaderComponent implements OnInit {
  userName = 'avital sloma';
  showOptions: boolean = false;

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    /* if (this.userService.loggedInUser) {
      this.userName = this.userService.loggedInUser.name
    } */
  }

  navigateToChooseAd(): void {
    this.router.navigate(['/create-new-add']);
  }

  toggleOptions(): void {
    this.showOptions = !this.showOptions;
  }

  logOutUser() {
    this.userService.logOutUser();
  }
}
