import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  template: `
    <header class="bg-white/90 backdrop-blur-md shadow-md sticky top-0 z-50 transition-all duration-300">
      <nav class="container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
        <a [routerLink]="['/']" [fragment]="'home'" class="flex items-center space-x-2">
          <img src="https://picsum.photos/40/40" alt="Poetree Preschool Logo" class="h-10 w-10 rounded-full object-cover">
          <span class="text-2xl font-bold text-green-800 font-['Baloo_2']">Poetreepreschool</span>
        </a>

        <!-- Desktop Menu -->
        <div class="hidden md:flex items-center space-x-1">
          @for (link of navLinks; track link.label) {
            <a [routerLink]="link.path" [fragment]="link.fragment ? link.fragment : null" (click)="closeMenu()"
               class="px-4 py-2 text-gray-600 hover:text-green-700 hover:bg-green-50 rounded-md transition-colors duration-300">
              {{ link.label }}
            </a>
          }
        </div>

        <!-- Mobile Menu Button -->
        <div class="md:hidden">
          <button (click)="toggleMenu()" class="text-gray-600 hover:text-green-700 focus:outline-none">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              @if (!isMenuOpen()) {
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>
              } @else {
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              }
            </svg>
          </button>
        </div>
      </nav>

      <!-- Mobile Menu -->
      <div [class.hidden]="!isMenuOpen()" class="md:hidden bg-white border-t">
        <div class="flex flex-col px-2 pt-2 pb-3 space-y-1 sm:px-3">
          @for (link of navLinks; track link.label) {
            <a [routerLink]="link.path" [fragment]="link.fragment ? link.fragment : null" (click)="closeMenu()"
               class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-green-700 hover:bg-green-50">
              {{ link.label }}
            </a>
          }
        </div>
      </div>
    </header>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  isMenuOpen = signal(false);

  navLinks = [
    { label: 'Home', path: '/', fragment: 'home' },
    { label: 'About Us', path: '/', fragment: 'about-us' },
    { label: 'Our Program', path: '/', fragment: 'programs' },
    { label: 'Gallery', path: '/', fragment: 'gallery' },
    { label: 'Admissions', path: '/', fragment: 'admissions' },
    { label: 'Contact Us', path: '/contact' }
  ];

  toggleMenu() {
    this.isMenuOpen.update(value => !value);
  }

  closeMenu() {
    this.isMenuOpen.set(false);
  }
}