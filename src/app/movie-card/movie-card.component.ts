import { Component, Input, OnInit, TrackByFunction } from '@angular/core';
import { Imovie } from '../model/movie';

@Component({
  selector: 'app-movie-card',
  templateUrl: './movie-card.component.html',
  styleUrls: ['./movie-card.component.scss'],
})
export class MovieCardComponent implements OnInit {
  @Input() movie!: Imovie;
  trackById!: TrackByFunction<any>;
  constructor() {}

  ngOnInit(): void {}
}
