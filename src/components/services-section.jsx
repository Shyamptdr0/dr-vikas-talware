"use client";

export function ServicesSection() {
  const services = [
    { title: '🔬 Skin Prick Testing', desc: 'Painless allergy screening to identify specific triggers' },
    { title: '💉 Immunotherapy', desc: 'Reduces allergic reaction triggers through targeted treatment' },
    { title: '🌬️ Spirometry', desc: 'Lung function evaluation and respiratory assessment' },
    { title: '🧪 Component Resolved Diagnostics', desc: 'Precise allergy trigger identification' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Services & Diagnostics
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Advanced diagnostic tools and personalized treatment plans
          </p>
        </div>

        <div className="space-y-4">
          {services.map((s, i) => (
            <div key={i} className="bg-gradient-to-r from-blue-50 to-white rounded-lg p-8 border border-blue-100 hover:shadow-lg transition-shadow duration-300">
              <div className="text-xl font-semibold text-gray-900 mb-2">{s.title}</div>
              <div className="text-gray-600">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
