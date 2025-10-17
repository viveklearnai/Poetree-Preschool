// src/components/activity-centre/activity-centre.component.ts
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-activity-centre',
  imports: [NgOptimizedImage],
  template: `
    <section id="activity-centre" class="py-16 md:py-24 bg-white">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-green-800 mb-12 font-['Baloo_2']">Activity Centre</h2>
      </div>
      <div class="w-full overflow-hidden marquee-container">
        <div class="flex flex-nowrap scrolling-wrapper">
          <!-- Render items once -->
          @for (activity of activities; track activity.title + '-1') {
            <div class="flex-shrink-0 w-64 mx-6 flex flex-col items-center">
              <img [ngSrc]="activity.imageUrl" width="200" height="200" class="w-48 h-48 rounded-full object-cover shadow-lg" [alt]="activity.title">
              <h3 class="text-xl font-semibold mt-6 text-gray-700">{{ activity.title }}</h3>
            </div>
          }
          <!-- Duplicate items for seamless loop -->
          @for (activity of activities; track activity.title + '-2') {
            <div class="flex-shrink-0 w-64 mx-6 flex flex-col items-center">
              <img [ngSrc]="activity.imageUrl" width="200" height="200" class="w-48 h-48 rounded-full object-cover shadow-lg" [alt]="activity.title">
              <h3 class="text-xl font-semibold mt-6 text-gray-700">{{ activity.title }}</h3>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .scrolling-wrapper {
      animation: scroll 40s linear infinite;
    }

    @keyframes scroll {
      from { transform: translateX(0); }
      to { transform: translateX(-50%); }
    }

    .marquee-container:hover .scrolling-wrapper {
        animation-play-state: paused;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActivityCentreComponent {
  activities = [
    {
      title: 'Settlers Program',
      imageUrl: 'https://images.pexels.com/photos/4643353/pexels-photo-4643353.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' 
    },
    {
      title: 'Confidence Building',
      imageUrl: 'https://images.pexels.com/photos/8372731/pexels-photo-8372731.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' 
    },
    {
      title: 'संस्कारवर्ग',
      imageUrl: 'https://images.pexels.com/photos/10819194/pexels-photo-10819194.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' 
    },
    {
      title: 'Unique Storytelling Methodology',
      imageUrl: 'https://images.pexels.com/photos/8372739/pexels-photo-8372739.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2'
    }
  ];
}