'use client';

export function ConditionsSection() {
  const conditions = [
    { name: 'Seasonal Allergy', icon: '🌸' },
    { name: 'Asthma', icon: '💨' },
    { name: 'Food Allergy', icon: '🍎' },
    { name: 'Drug Allergy', icon: '💊' },
    { name: 'Skin Allergy', icon: '🔴' },
    { name: 'Eye Allergy', icon: '👁️' },
    { name: 'Insect Bite Allergy', icon: '🐝' },
    { name: 'Anaphylaxis', icon: '⚠️' },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Conditions Treated
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Expert diagnosis and treatment for allergic and respiratory conditions in children and adults
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {conditions.map((condition, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-8 border border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all duration-300 text-center"
            >
              <div className="text-4xl mb-3">{condition.icon}</div>
              <h3 className="text-gray-900 font-semibold text-lg">{condition.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
