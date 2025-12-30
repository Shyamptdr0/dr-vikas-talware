'use client';

export function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="bg-gray-300 rounded-xl w-full h-140 flex items-center justify-center overflow-hidden">
              <img src="/vikas2.png" alt="Dr. Vikas Talware" className="w-full h-full object-cover" />
            </div>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              About Dr. Vikas Talware
            </h2>
            <p className="text-gray-600 text-lg mb-4 leading-relaxed font-semibold">
              MBBS, MD - Pediatric Allergy Specialist
            </p>
            <p className="text-gray-600 text-lg mb-4 leading-relaxed">
              Dr. Vikas Talware is a highly skilled pediatric allergist and immunologist with extensive expertise in diagnosing and managing allergies, asthma, and respiratory conditions for individuals of all ages—infants, children, adolescents, and adults.
            </p>
            <p className="text-gray-600 text-lg mb-4 leading-relaxed">
              With years of professional experience and continuous education in clinical allergology and immunology, Dr. Vikas is committed to providing compassionate, evidence-based care to every patient.
            </p>
            

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-blue-600 mb-1">10+</div>
                <p className="text-gray-600 font-medium">Years of Experience</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-blue-600 mb-1">5000+</div>
                <p className="text-gray-600 font-medium">Patients Treated</p>
              </div>
            </div>

            <a href="/about" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200">
              Read more
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
