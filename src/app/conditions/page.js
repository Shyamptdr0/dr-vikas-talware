import { Footer } from '@/components/footer';

export const metadata = {
  title: 'Conditions Treated - Dr. Vikas Medical Clinic',
  description: 'Complete list of allergic and respiratory conditions treated by Dr. Vikas',
};

export default function ConditionsPage() {
  const conditions = [
    {
      name: 'Seasonal Allergy',
      icon: '🌸',
      description: 'Allergic reactions triggered by seasonal allergens such as pollen from trees, grasses, and weeds.',
      symptoms: ['Nasal congestion', 'Sneezing', 'Itchy eyes', 'Throat irritation'],
    },
    {
      name: 'Asthma',
      icon: '💨',
      description: 'Chronic respiratory condition characterized by inflamed airways and difficulty breathing.',
      symptoms: ['Shortness of breath', 'Chest tightness', 'Wheezing', 'Coughing especially at night'],
    },
    {
      name: 'Food Allergy',
      icon: '🍎',
      description: 'Immune system reaction to specific food proteins, which can range from mild to severe.',
      symptoms: ['Oral tingling', 'Swelling of lips/tongue', 'GI symptoms', 'Skin reactions'],
    },
    {
      name: 'Drug Allergy',
      icon: '💊',
      description: 'Adverse immune reaction to medications, ranging from mild rashes to severe anaphylaxis.',
      symptoms: ['Rash', 'Fever', 'Joint pain', 'Swelling'],
    },
    {
      name: 'Skin Allergy',
      icon: '🔴',
      description: 'Allergic reactions that manifest on the skin, including eczema, contact dermatitis, and urticaria.',
      symptoms: ['Itching', 'Redness', 'Swelling', 'Hives'],
    },
    {
      name: 'Eye Allergy',
      icon: '👁️',
      description: 'Allergic inflammation of the conjunctiva causing discomfort and vision issues.',
      symptoms: ['Itchy eyes', 'Tearing', 'Redness', 'Puffy eyelids'],
    },
    {
      name: 'Insect Bite Allergy',
      icon: '🐝',
      description: 'Severe allergic reactions to insect venom, particularly from bees, wasps, and mosquitoes.',
      symptoms: ['Localized swelling', 'Severe itching', 'Anaphylaxis (in severe cases)'],
    },
    {
      name: 'Anaphylaxis',
      icon: '⚠️',
      description: 'Severe, life-threatening allergic reaction requiring immediate medical attention.',
      symptoms: ['Difficulty breathing', 'Drop in blood pressure', 'Loss of consciousness', 'Rapid pulse'],
    },
  ];

  return (
    <main>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Conditions Treated</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Dr. Vikas provides expert diagnosis and personalized treatment for a comprehensive range of allergic and respiratory conditions in children and adults.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {conditions.map((condition, index) => (
            <div key={index} className="bg-white rounded-lg p-8 border border-gray-200 hover:shadow-lg transition-shadow duration-300">
              <div className="text-5xl mb-4">{condition.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{condition.name}</h3>
              <p className="text-gray-600 mb-4">{condition.description}</p>
              <div className="bg-blue-50 rounded p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Common Symptoms:</h4>
                <ul className="space-y-1">
                  {condition.symptoms.map((symptom, i) => (
                    <li key={i} className="text-sm text-gray-600 flex items-start">
                      <span className="mr-2">•</span>
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-blue-50 rounded-lg p-8 border border-blue-200 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Need Expert Care?</h2>
          <p className="text-gray-600 mb-6">
            Schedule a consultation with Dr. Vikas to get a proper diagnosis and personalized treatment plan.
          </p>
          <a href="/contact" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
            Call for Appointment
          </a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
