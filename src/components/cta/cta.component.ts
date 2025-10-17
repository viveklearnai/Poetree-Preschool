// Fix: Replaced placeholder content with a functional standalone cta component.
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cta',
  imports: [RouterLink],
  template: `
    <section id="admissions" class="py-16 md:py-24 bg-green-600">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h2 class="text-3xl md:text-4xl font-bold mb-4 font-['Baloo_2']">Ready to Join Our Family?</h2>
        <p class="text-lg md:text-xl max-w-3xl mx-auto mb-8">
          Spaces are limited! Take the first step towards a bright future for your child. Schedule a tour or contact our admissions team today.
        </p>
        <a routerLink="/contact" class="bg-white hover:bg-gray-100 text-green-700 font-bold py-3 px-8 rounded-full transition-transform duration-300 hover:scale-105 shadow-lg">
          Enroll Now
        </a>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CtaComponent {}