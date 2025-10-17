import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-gallery',
  imports: [NgOptimizedImage],
  template: `
    <section id="gallery" class="py-16 md:py-24 bg-gray-50">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-green-800 font-['Baloo_2']">A Glimpse of Our World</h2>
          <p class="text-lg text-gray-600 mt-4">
            Explore the joyful moments, creative activities, and happy faces that make our preschool a special place to learn and grow.
          </p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          @for (image of galleryImages; track image.src) {
            <div class="group relative overflow-hidden rounded-xl shadow-lg aspect-w-1 aspect-h-1 bg-gray-200">
              <img [ngSrc]="image.src" [alt]="image.alt" width="400" height="400"
                   class="w-full h-full object-cover transform transition-transform duration-500 ease-in-out group-hover:scale-110">
              <div class="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryComponent {
  galleryImages = [
    { src: 'https://images.pexels.com/photos/8613071/pexels-photo-8613071.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2', alt: 'Kids enjoying arts and crafts' },
    { src: 'https://images.pexels.com/photos/8613059/pexels-photo-8613059.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2', alt: 'A young child painting with watercolors' },
    { src: 'https://images.pexels.com/photos/1720186/pexels-photo-1720186.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2', alt: 'Colorful learning toys in a classroom' },
    { src: 'https://images.pexels.com/photos/5807974/pexels-photo-5807974.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2', alt: 'A happy Indian child playing outdoors' },
    { src: 'https://images.pexels.com/photos/8372749/pexels-photo-8372749.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2', alt: 'A group of Indian children learning together' },
    { src: 'https://images.pexels.com/photos/8613054/pexels-photo-8613054.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2', alt: 'Hands-on sensory play with paint' },
    { src: 'https://images.pexels.com/photos/8613309/pexels-photo-8613309.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2', alt: 'A child engaged in playful learning with wooden toys' },
    { src: 'https://images.pexels.com/photos/31447794/pexels-photo-31447794.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2', alt: 'Two young girls smiling and working together' },
  ];
}