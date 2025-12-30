import { Footer } from '@/components/footer';

export const metadata = {
  title: 'Services - Dr. Vikas Medical Clinic',
  description: 'Comprehensive allergy diagnosis and treatment services',
};

export default function ServicesPage() {
  const services = [
    {
      id: 1,
      icon: '🔬',
      title: 'Skin Prick Testing',
      description: 'Quick, accurate diagnostic method for identifying allergens.',
      details: [
        'Quick and painless procedure',
        'Results available in 20 minutes',
        'Suitable for all age groups',
        'No bleeding involved',
        'High accuracy rate',
      ],
    },
    {
      id: 2,
      icon: '🧬',
      title: 'Component Resolved Diagnostics (CRD)',
      description: 'Advanced molecular testing for precise allergen identification.',
      details: [
        'Identifies specific protein components',
        'More accurate than traditional testing',
        'Helps distinguish cross-reactivity',
        'Guides treatment decisions',
        'Useful for complex allergies',
      ],
    },
    {
      id: 3,
      icon: '💊',
      title: 'Immunotherapy',
      description: 'Long-term treatment to reduce or eliminate allergic reactions.',
      details: [
        'Subcutaneous immunotherapy (allergy shots)',
        'Sublingual immunotherapy (tablets)',
        'Personalized treatment duration',
        '80% success rate with regular treatment',
        'Effective for seasonal and perennial allergies',
      ],
    },
    {
      id: 4,
      icon: '💨',
      title: 'Spirometry Testing',
      description: 'Non-invasive lung function test for respiratory health assessment.',
      details: [
        'Measures lung capacity',
        'Assesses breathing efficiency',
        'Diagnoses asthma and COPD',
        'Monitors disease progression',
        'Quick and painless',
      ],
    },
    {
      id: 5,
      icon: '📋',
      title: 'Allergy Management Plans',
      description: 'Personalized treatment strategies for optimal allergy control.',
      details: [
        'Comprehensive allergy assessment',
        'Medication prescriptions',
        'Allergen avoidance guidance',
        'Lifestyle recommendations',
        'Regular follow-up consultations',
      ],
    },
    {
      id: 6,
      icon: '👶',
      title: 'Pediatric Allergy Services',
      description: 'Specialized care for infants, children, and adolescents.',
      details: [
        'Child-friendly consultation approach',
        'Age-appropriate testing methods',
        'Family-centered care',
        'School allergy management',
        'Food allergy assessment',
      ],
    },
  ];

  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-50 to-white py-20">
        <div className="absolute -left-20 -top-20 w-96 h-96 bg-white/20 rounded-full blur-3xl" />
        <div className="absolute -right-32 -bottom-32 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl" />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
              Comprehensive Care
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
              Professional Allergy Services
            </h1>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              Advanced diagnostic and treatment options tailored to your needs. Expert care for allergies, asthma, and immunological conditions.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden hover:border-blue-200"
              >
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 border-b border-gray-100">
                  <div className="text-5xl mb-3">{service.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition">
                    {service.title}
                  </h3>
                </div>

                <div className="p-6">
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4 text-sm uppercase tracking-wide">Key Features</h4>
                    <ul className="space-y-3">
                      {service.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          <span className="text-gray-600 text-sm">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Why Choose Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-block p-4 bg-blue-100 rounded-full mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Accurate Diagnosis</h3>
              <p className="text-gray-600">State-of-the-art testing methods for precise allergen identification</p>
            </div>
            <div className="text-center">
              <div className="inline-block p-4 bg-green-100 rounded-full mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Personalized Care</h3>
              <p className="text-gray-600">Customized treatment plans tailored to your specific needs</p>
            </div>
            <div className="text-center">
              <div className="inline-block p-4 bg-purple-100 rounded-full mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h-2m0 0H8m4 0v2m0-2v-2m6 0h2m0 0h2m-2 0v2m0-2v-2" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Expert Support</h3>
              <p className="text-gray-600">Comprehensive follow-up and ongoing management support</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Start Your Treatment?
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Schedule a consultation with Dr. Vikas to discuss your symptoms and find the perfect treatment plan for you.
          </p>
          <a href="/contact" className="inline-flex items-center justify-center px-10 py-4 bg-blue-600 text-white rounded-lg font-semibold shadow-lg hover:bg-blue-700 transition transform hover:scale-105">
            Call for Appointment
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
