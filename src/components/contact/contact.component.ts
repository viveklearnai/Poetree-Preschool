import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="py-16 md:py-24 bg-white">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl mx-auto text-center">
          <h1 class="text-4xl md:text-5xl font-bold text-green-800 mb-4 font-['Baloo_2']">Contact Us</h1>
          <p class="text-gray-600 text-lg mb-12">
            We'd love to hear from you! Whether you have a question about our programs, admissions, or anything else, our team is ready to answer all your questions.
          </p>
        </div>

        <div class="max-w-2xl mx-auto bg-gray-50 p-8 rounded-xl shadow-lg border border-gray-200">
          @if (formSubmitted()) {
            <div class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-6" role="alert">
              <strong class="font-bold">Thank you!</strong>
              <span class="block sm:inline"> Your message has been sent successfully. We'll get back to you soon.</span>
            </div>
          }

          @if (submissionError()) {
            <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6" role="alert">
              <strong class="font-bold">Oops!</strong>
              <span class="block sm:inline"> {{ submissionError() }}</span>
            </div>
          }

          <form [formGroup]="contactForm" (ngSubmit)="submitForm()" novalidate class="space-y-6">
            <div>
              <label for="name" class="block text-gray-700 font-semibold mb-2">Full Name</label>
              <input type="text" id="name" formControlName="name" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
              @if (name?.invalid && (name?.dirty || name?.touched)) {
                <p class="text-red-500 text-sm mt-1">Name is required.</p>
              }
            </div>
           
            <div>
              <label for="email" class="block text-gray-700 font-semibold mb-2">Email Address</label>
              <input type="email" id="email" formControlName="email" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
              @if (email?.invalid && (email?.dirty || email?.touched)) {
                  <div class="text-red-500 text-sm mt-1">
                    @if (email?.errors?.['required']) {
                      <p>Email is required.</p>
                    }
                    @if (email?.errors?.['email']) {
                      <p>Please enter a valid email address.</p>
                    }
                  </div>
                }
            </div>

            <div>
              <label for="subject" class="block text-gray-700 font-semibold mb-2">Subject</label>
              <input type="text" id="subject" formControlName="subject" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
              @if (subject?.invalid && (subject?.dirty || subject?.touched)) {
                  <p class="text-red-500 text-sm mt-1">Subject is required.</p>
                }
            </div>

            <div>
              <label for="message" class="block text-gray-700 font-semibold mb-2">Message</label>
              <textarea id="message" formControlName="message" rows="5" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"></textarea>
              @if (message?.invalid && (message?.dirty || message?.touched)) {
                  <p class="text-red-500 text-sm mt-1">Message is required.</p>
                }
            </div>

            <div class="text-center">
              <button type="submit" class="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full transition-transform duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed" [disabled]="contactForm.invalid || isSubmitting()">
                @if (isSubmitting()) {
                  <span>Sending...</span>
                } @else {
                  <span>Send Message</span>
                }
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  `
})
export class ContactComponent {
  formSubmitted = signal(false);
  submissionError = signal<string | null>(null);
  isSubmitting = signal(false);

  contactForm: FormGroup;
  private http: HttpClient;

  constructor() {
    const fb: FormBuilder = inject(FormBuilder);
    this.http = inject(HttpClient);
    this.contactForm = fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', Validators.required]
    });
  }

  get name() { return this.contactForm.get('name'); }
  get email() { return this.contactForm.get('email'); }
  get subject() { return this.contactForm.get('subject'); }
  get message() { return this.contactForm.get('message'); }

  submitForm() {
    this.contactForm.markAllAsTouched();
    if (this.contactForm.invalid) {
      return;
    }

    this.isSubmitting.set(true);
    this.submissionError.set(null);

    // IMPORTANT: In a real application, this URL would point to your backend API.
    // The backend is responsible for securely sending the email.
    // Client-side code cannot send emails directly without exposing sensitive credentials.
    const apiEndpoint = '/api/send-email'; 

    this.http.post(apiEndpoint, this.contactForm.value).subscribe({
      next: () => {
        console.log('Form Submitted to backend:', this.contactForm.value);
        this.formSubmitted.set(true);
        this.contactForm.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => this.formSubmitted.set(false), 5000);
        this.isSubmitting.set(false);
      },
      error: (error) => {
        console.error('Submission failed:', error);
        this.submissionError.set('Sorry, your message could not be sent. Please try again later.');
        this.isSubmitting.set(false);
      }
    });
  }
}