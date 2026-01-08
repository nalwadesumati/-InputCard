import { Component, OnInit, TrackByFunction } from '@angular/core';
import { Imobile } from '../model/mobile';
import { mobileProducts } from '../shared/mobile';

@Component({
  selector: 'app-mobile-dashboard',
  templateUrl: './mobile-dashboard.component.html',
  styleUrls: ['./mobile-dashboard.component.scss'],
})
export class MobileDashboardComponent implements OnInit {
  mobileProducts: Array<Imobile> = mobileProducts;
  trackById!: TrackByFunction<Imobile>;

  constructor() {}

  ngOnInit(): void {}
}
