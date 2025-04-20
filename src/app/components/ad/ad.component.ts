import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdsService } from '../../core/services/ads.service';
import { DataService } from '../../core/services/data.service';
import { Ad } from '../../models/ad.model';

@Component({
  selector: 'app-ad',
  templateUrl: './ad.component.html',
  styleUrls: ['./ad.component.scss']
})
export class AdComponent implements OnInit {
  @Input() rentAd!: Ad

  constructor(private router: Router, private adsService: AdsService) {}

  ngOnInit(): void {
  }

  navigateToAdPage() {
    this.adsService.setSelectedAd(this.rentAd);
    this.router.navigate(['/ad-page']);
  }

}
