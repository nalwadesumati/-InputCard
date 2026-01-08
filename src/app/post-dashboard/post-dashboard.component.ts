import { Component, OnInit } from '@angular/core';
import { Ipost } from '../model/post';
import { postArr } from '../shared/post';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss'],
})
export class PostDashboardComponent implements OnInit {
  postArr: Ipost[] = postArr;
  constructor() {}

  ngOnInit(): void {}
}
