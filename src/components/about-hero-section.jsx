"use client";

export function AboutHeroSection() {
  return (
    <section className="relative bg-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">About Dr. Vikas Talware</h1>
            <p className="text-lg text-gray-700 mb-6 max-w-xl">Experienced Pediatrician specializing in allergy and pediatric care. Dr. Vikas Talware Clinic in Khargone provides comprehensive diagnosis, immunotherapy, and personalized treatment for children and adults.</p>

            <div className="flex gap-4">
              <a href="/contact" className="px-6 py-3 bg-green-600 text-white rounded-md font-semibold hover:bg-green-700">Book Appointment</a>
              <a href="/contact" className="px-6 py-3 border border-gray-200 rounded-md text-gray-700 hover:bg-gray-50">Contact Clinic</a>
            </div>

            <div className="mt-8 flex space-x-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">10+</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">5k+</div>
                <div className="text-sm text-gray-600">Patients</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">98%</div>
                <div className="text-sm text-gray-600">Satisfaction</div>
              </div>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-sm">
              <div className="rounded-2xl overflow-hidden shadow-lg h-80">
                <img src="/vikas1.png" alt="Dr. Vikas" className="w-full h-full object-cover" />
              </div>
              <div className="mt-4 text-sm text-gray-600">
                <p className="font-semibold">MD, MBBS — Pediatric Allergy & Immunology</p>
                <p>Focused on evidence-based treatment and family-centered care.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
