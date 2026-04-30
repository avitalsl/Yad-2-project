import { Component, Input, OnInit } from '@angular/core';
import { Ad } from '../../../models/ad.model';
import { AdsService } from '../../../core/services/ads.service';

@Component({
  selector: 'app-small-ad',
  templateUrl: './small-ad.component.html',
  styleUrl: './small-ad.component.scss',
})
export class SmallAdComponent implements OnInit {
  @Input() ad: Ad | undefined;

  constructor(private adsService: AdsService) {}

  ngOnInit(): void {}
}
