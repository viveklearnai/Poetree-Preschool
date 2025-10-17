// Fix: Replaced placeholder content with a functional standalone welcome component.
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-welcome',
  imports: [NgOptimizedImage],
  template: `
    <section id="about-us" class="py-16 md:py-24 bg-white">
      <div class="container mx-auto px-6 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto">
          <h2 class="text-3xl md:text-4xl font-bold text-green-800 mb-4 font-['Baloo_2']">About Us</h2>
          <p class="text-lg text-gray-600 mb-8">
            Welcome to our preschool! We are proud to have a team of dedicated and ECE (Early Childhood Education) certified teachers who are passionate about nurturing young minds and providing a solid foundation for their educational journey.
          </p>
          <h3 class="text-xl mb-10 text-gray-700">Here's what you can expect from our preschool:</h3>
        </div>

        <div class="space-y-20">
          @for (feature of preschoolFeatures; track feature.title; let i = $index) {
            <div class="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
              <!-- Text content -->
              <div class="md:col-span-2" [class.md:order-last]="i % 2 !== 0">
                <h3 class="text-2xl md:text-3xl font-bold text-green-700 mb-4 font-['Baloo_2']">{{ feature.title }}</h3>
                <p class="text-gray-600 leading-relaxed">{{ feature.description }}</p>
              </div>
              
              <!-- Image -->
              <div class="md:col-span-1">
                <img [ngSrc]="feature.imageUrl" width="600" height="500" class="rounded-xl shadow-2xl w-full" [alt]="feature.title">
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WelcomeComponent {
  preschoolFeatures = [
    {
      title: "Qualified and Experienced Teachers",
      description:
        "Our team consists of highly trained and experienced ECE certified teachers who have a deep understanding of child development. They are skilled in creating engaging and age-appropriate learning experiences for children.",
      imageUrl: "https://images.pexels.com/photos/8923043/pexels-photo-8923043.jpeg?auto=compress&cs=tinysrgb&w=600&h=500&dpr=2"
    },
    {
      title: "Child-Centered Approach",
      description:
        "At our preschool, we believe in a child-centered approach to education. We understand that each child is unique and has their own individual learning style. Our teachers create a supportive and inclusive environment that encourages children to explore, discover, and learn at their own pace.",
      imageUrl: "https://images.pexels.com/photos/8422132/pexels-photo-8422132.jpeg?auto=compress&cs=tinysrgb&w=600&h=500&dpr=2"
    },
    {
      title: "Play-Based Learning",
      description:
        "We believe that play is a vital component of a child's learning and development. Our curriculum is designed to incorporate play-based learning activities that foster creativity, critical thinking, problem-solving skills, and social-emotional development. Through play, children build a love for learning and develop a strong foundation for future academic success.",
      imageUrl: "https://images.pexels.com/photos/5329056/pexels-photo-5329056.jpeg?auto=compress&cs=tinysrgb&w=600&h=500&dpr=2"
    },
    {
      title: "Individualized Attention",
      description:
        "We value the importance of individualized attention and strive to maintain small class sizes. This allows our teachers to provide personalized guidance and support to each child, recognizing their strengths, interests, and areas for growth. We aim to create a warm and nurturing environment where children feel safe, valued, and empowered.",
      imageUrl: "https://images.pexels.com/photos/8613313/pexels-photo-8613313.jpeg?auto=compress&cs=tinysrgb&w=600&h=500&dpr=2"
    },
    {
      title: "Strong Partnerships with Families",
      description:
        "We believe that parents and guardians play an essential role in a child's education. We encourage open communication and maintain strong partnerships with families. Our teachers regularly provide updates on your child's progress and we welcome your input and involvement in their learning journey.",
      imageUrl: "https://images.pexels.com/photos/4643353/pexels-photo-4643353.jpeg?auto=compress&cs=tinysrgb&w=600&h=500&dpr=2"
    },
    {
      title: "Safe and Stimulating Environment",
      description:
        "Your child's safety and well-being are our top priorities. We maintain a clean, secure and stimulating environment that is conducive to learning and exploration. We adhere to strict safety protocols and ensure that our facilities and materials are age-appropriate and maintained to the highest standards.",
      imageUrl: "https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=600&h=500&dpr=2"
    },
    {
      title: "Holistic Development",
      description:
        "Our preschool program focuses on the holistic development of each child, encompassing their cognitive, physical, social, emotional, and creative growth. We offer a range of activities, including art, music, storytelling, outdoor play, and hands-on experiences, to provide a well-rounded educational experience.",
      imageUrl: "https://images.pexels.com/photos/34195649/pexels-photo-34195649.jpeg?auto=compress&cs=tinysrgb&w=600&h=500&dpr=2"
    }
  ];
}