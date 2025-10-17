// Fix: Replaced placeholder content with a functional standalone programs component.
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-programs',
  imports: [RouterLink, NgOptimizedImage],
  template: `
    <section id="programs" class="py-16 md:py-24 bg-green-50/50">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-green-800 mb-12 font-['Baloo_2']">Our Programs</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          @for (program of programs; track program.title) {
            <div class="bg-white rounded-lg shadow-lg p-8 transform hover:-translate-y-2 transition-transform duration-300 flex flex-col">
              <img [ngSrc]="program.imageUrl" width="128" height="128" class="w-32 h-32 rounded-full mx-auto mb-6 object-cover shadow-md" [alt]="program.title">
              <h3 class="text-2xl font-bold mb-4 text-green-700 font-['Baloo_2']">{{ program.title }}</h3>
              <p class="text-lg font-medium text-gray-500 mb-4">{{program.age}}</p>
              <p class="text-gray-600 mb-6 flex-grow text-justify">{{ program.description }}</p>
              <a routerLink="/" fragment="home" class="mt-auto bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-full transition-colors duration-300 self-center">
                Learn More
              </a>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgramsComponent {
  programs = [
  {
    title: 'Play Group',
    age: '2 - 3 Years',
    description:
      'Our Play Group program provides a warm, nurturing introduction to school life. Children explore the world around them through sensory play, music, art, and free movement. The focus is on developing curiosity, basic communication, and social interaction skills in a joyful environment.',
    imageUrl: 'https://images.pexels.com/photos/8613309/pexels-photo-8613309.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2'
  },
  {
    title: 'Nursery',
    age: '3 - 4 Years',
    description:
      'In Nursery, children begin their early learning journey with structured activities that promote language development, cognitive skills, and fine motor coordination. The curriculum includes storytelling, early math concepts, creative art, and guided play to prepare them for kindergarten.',
    imageUrl: 'https://images.pexels.com/photos/8613071/pexels-photo-8613071.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2'
  },
  {
    title: 'Day Care',
    age: '1.5 - 10 Years',
    description:
      'Our Day Care offers a safe, homely, and engaging environment for children to play, learn, and rest under the care of trained educators. Activities are designed to foster independence, creativity, and social development throughout the day.',
    imageUrl: 'https://images.pexels.com/photos/8613059/pexels-photo-8613059.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2'
  }
];
}