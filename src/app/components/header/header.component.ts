import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit{
  currentHoverIndex: number = -1

  constructor(private router: Router) {}
  ngOnInit(): void {
    
  }

  showHiddenList(index: number): void {
    this.currentHoverIndex = index;
  }

  hideHiddenList(index: number): void {
    this.currentHoverIndex = -1;
  }

  navigateToLogin(): void {
    this.router.navigate(['/login-page']);
  }

}
