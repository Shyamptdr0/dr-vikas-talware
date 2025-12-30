'use client';

import { Star } from 'lucide-react';

export function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Priya Singh',
      condition: 'Food Allergy Patient',
      text: 'Dr. Vikas provided excellent care for my food allergies. The skin prick testing gave me clarity on my triggers, and the personalized treatment plan has greatly improved my quality of life.',
      rating: 5,
    },
    {
      name: 'Rajesh Patel',
      condition: 'Asthma Patient',
      text: 'I came to Dr. Vikas with severe asthma symptoms. The spirometry testing and detailed consultation helped identify the root cause. I\'m breathing much better now!',
      rating: 5,
    },
    {
      name: 'Meera Sharma',
      condition: 'Seasonal Allergy Patient',
      text: 'Very professional and caring doctor. Dr. Vikas took time to understand my seasonal allergies and recommended both medical and lifestyle changes. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Arun Kumar',
      condition: 'Pediatric Patient Parent',
      text: 'My 8-year-old had persistent allergies. Dr. Vikas was very patient and kind with my son. The immunotherapy has been a game-changer for our family.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-gray-50" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Patient Testimonials
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Real stories from our satisfied patients
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              <div>
                <h4 className="text-gray-900 font-semibold">
                  {testimonial.name}
                </h4>
                <p className="text-gray-500 text-sm">{testimonial.condition}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
