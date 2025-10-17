// Fix: Replaced templateUrl with an inline template and configured as a standalone component.
import { Component, ChangeDetectionStrategy, signal, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, NgOptimizedImage],
  template: `
    <section id="home" class="relative min-h-[60vh] md:min-h-[80vh] flex items-center justify-center text-white overflow-hidden">
      <!-- Image Slider Container -->
      @for (image of images(); track image.src; let i = $index) {
        <img 
          [ngSrc]="image.src" 
          priority
          fill 
          class="object-cover absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out" 
          [class.opacity-100]="i === currentIndex()"
          [class.opacity-0]="i !== currentIndex()"
          [alt]="image.alt">
      }
      
      <div class="absolute inset-0 bg-black opacity-40 z-10"></div>

      <!-- Static Content Overlay -->
      <div class="relative z-20 text-center px-4 sm:px-6 lg:px-8 py-6">
        <h1 class="text-4xl md:text-6xl font-extrabold mb-4 font-['Baloo_2'] drop-shadow-lg">POETREE</h1>
        <p class="text-lg md:text-xl max-w-3xl mx-auto mb-8 drop-shadow">Preschool & Child Care Centre</p>
        <div class="flex justify-center space-x-4">
          <a routerLink="/contact" fragment="" class="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full transition-transform duration-300 hover:scale-105">
            Contact Us
          </a>
        </div>
      </div>

      <!-- Slider Controls -->
      <button (click)="prevImage()" class="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-black/30 hover:bg-black/50 text-white rounded-full p-3 focus:outline-none transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button (click)="nextImage()" class="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-black/30 hover:bg-black/50 text-white rounded-full p-3 focus:outline-none transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent implements OnInit, OnDestroy {
  images = signal([
    { src: 'https://images.pexels.com/photos/18650478/pexels-photo-18650478.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', alt: 'Children playing on swings at Poetree Preschool' },
    { src: 'https://images.pexels.com/photos/32399930/pexels-photo-32399930.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', alt: 'Happy Indian girl with colorful powder on her face' },
    { src: 'https://images.pexels.com/photos/4643352/pexels-photo-4643352.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', alt: 'Young Indian boy smiling at the camera' }
  ]);
  currentIndex = signal(0);
  private intervalId?: number;

  ngOnInit() {
    this.startAutoSlide();
  }

  ngOnDestroy() {
    this.clearAutoSlide();
  }

  startAutoSlide() {
    this.clearAutoSlide();
    this.intervalId = window.setInterval(() => {
      this.currentIndex.update(i => (i + 1) % this.images().length);
    }, 3000);
  }

  clearAutoSlide() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
  
  selectImage(index: number) {
    this.currentIndex.set(index);
    this.startAutoSlide(); // Reset timer on manual navigation
  }

  prevImage() {
    this.selectImage((this.currentIndex() - 1 + this.images().length) % this.images().length);
  }

  nextImage() {
    this.selectImage((this.currentIndex() + 1) % this.images().length);
  }
}