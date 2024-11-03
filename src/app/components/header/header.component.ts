import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit{
  currentHoverIndex: number = -1

  ngOnInit(): void {
    
  }

  showHiddenList(index: number): void {
    this.currentHoverIndex = index;
  }

  hideHiddenList(index: number): void {
    this.currentHoverIndex = -1;
  }

}
