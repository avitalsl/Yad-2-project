import { UserService } from '../../services/user.service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-personal-header',
  templateUrl: './personal-header.component.html',
  styleUrl: './personal-header.component.scss'
})
export class PersonalHeaderComponent implements OnInit {
  userName = 'avital sloma';
  showOptions: boolean = false

  constructor(private userService: UserService) { }

  ngOnInit(): void {
    /* if (this.userService.loggedInUser) {
      this.userName = this.userService.loggedInUser.name
    } */
  }

  toggleOptions(): void {
    this.showOptions = !this.showOptions
  }

  logOutUser() {
    this.userService.logOutUser()
  }

}
