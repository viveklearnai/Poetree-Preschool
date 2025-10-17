// Fix: Replaced placeholder content with a functional standalone home component.
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { HeroComponent } from '../hero/hero.component';
import { WelcomeComponent } from '../welcome/welcome.component';
import { ProgramsComponent } from '../programs/programs.component';
import { TestimonialsComponent } from '../testimonials/testimonials.component';
import { CtaComponent } from '../cta/cta.component';
import { ActivityCentreComponent } from '../activity-centre/activity-centre.component';
import { GalleryComponent } from '../gallery/gallery.component';

@Component({
  selector: 'app-home',
  imports: [
    HeroComponent,
    WelcomeComponent,
    ProgramsComponent,
    ActivityCentreComponent,
    GalleryComponent,
    TestimonialsComponent,
    CtaComponent
  ],
  template: `
    <app-hero></app-hero>
    <app-welcome></app-welcome>
    <app-programs></app-programs>
    <app-activity-centre></app-activity-centre>
    <app-gallery></app-gallery>
    <app-testimonials></app-testimonials>
    <app-cta></app-cta>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {}