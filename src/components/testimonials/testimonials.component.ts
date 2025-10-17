// Fix: Replaced placeholder content with a functional standalone testimonials component.
import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-testimonials',
  template: `
    <section id="testimonials" class="py-16 md:py-24 bg-white">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl md:text-4xl font-bold text-center text-green-800 mb-12 font-['Baloo_2']">What Parents Are Saying</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          @for (testimonial of testimonials; track testimonial.name) {
            <div class="bg-green-50/70 p-8 rounded-lg shadow-md border-l-4 border-yellow-500">
              <p class="text-gray-600 italic mb-4">"{{ testimonial.quote }}"</p>
              <p class="text-right font-bold text-green-800">- {{ testimonial.name }}</p>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestimonialsComponent {
  testimonials = [
    {
      name: 'Sarah J.',
      quote: 'Poetree Preschool has been a wonderful experience for our daughter. The teachers are so caring and the activities are engaging. She comes home happy every day!'
    },
    {
      name: 'Michael B.',
      quote: 'We are so impressed with the level of communication and the sense of community. It feels like a second family. Highly recommend this amazing school.'
    }
  ];
}