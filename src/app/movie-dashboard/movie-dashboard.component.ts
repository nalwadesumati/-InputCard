import { Component, OnInit, TrackByFunction } from '@angular/core';
import { Imovie } from '../model/movie';
import { movieArray } from '../shared/movie';

@Component({
  selector: 'app-movie-dashboard',
  templateUrl: './movie-dashboard.component.html',
  styleUrls: ['./movie-dashboard.component.scss'],
})
export class MovieDashboardComponent implements OnInit {
  movieArray: Imovie[] = movieArray;

  constructor() {}

  ngOnInit(): void {}
  trackById(index: number, movie: Imovie): number {
    return movie.id;
  }
}
