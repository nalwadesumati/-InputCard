import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PostCardComponent } from './post-card/post-card.component';
import { PostDashboardComponent } from './post-dashboard/post-dashboard.component';
import { MobileCardComponent } from './mobile-card/mobile-card.component';
import { MobileDashboardComponent } from './mobile-dashboard/mobile-dashboard.component';
import { MovieCardComponent } from './movie-card/movie-card.component';
import { MovieDashboardComponent } from './movie-dashboard/movie-dashboard.component';

@NgModule({
  declarations: [AppComponent, PostCardComponent, PostDashboardComponent, MobileCardComponent, MobileDashboardComponent, MovieCardComponent, MovieDashboardComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatTooltipModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
