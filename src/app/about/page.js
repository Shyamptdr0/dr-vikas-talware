import { AboutHeroSection } from "@/components/about-hero-section";
import { Footer } from "@/components/footer";

export const metadata = {
  title: "About Dr. Vikas - Experienced Physician",
  description: "Learn about Dr. Vikas and his expertise in allergy treatment",
};

export default function AboutPage() {
  return (
    <main className="bg-white">
      <AboutHeroSection />

      {/* Qualifications & Approach */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Qualifications & Clinical Expertise
              </h2>
              <p className="text-gray-700 mb-6">
                Dr. Vikas combines advanced clinical training with years of
                hands-on pediatric allergy practice. He emphasizes precise
                diagnosis, patient education, and tailored treatment plans.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow">
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Education & Certifications
                  </h4>
                  <ul className="text-gray-600 list-disc list-inside space-y-1 text-sm">
                    <li>MBBS, [Institute Name]</li>
                    <li>MD, [Specialization Institute]</li>
                    <li>Fellowship in Clinical Allergy & Immunology</li>
                    <li>Member, Indian Academy of Allergy & Immunology</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Clinical Services
                  </h4>
                  <ul className="text-gray-600 list-disc list-inside space-y-1 text-sm">
                    <li>Skin Prick Testing</li>
                    <li>Component Resolved Diagnostics (CRD)</li>
                    <li>Immunotherapy (SCIT & SLIT)</li>
                    <li>Spirometry & Respiratory Assessment</li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 bg-white p-6 rounded-lg shadow">
                <h4 className="font-semibold text-gray-900 mb-3">
                  Approach to Patient Care
                </h4>
                <p className="text-gray-600">
                  We focus on evidence-based, family-friendly care that balances
                  clinical effectiveness with quality of life. Our approach
                  includes comprehensive testing, personalized treatment, and
                  long-term follow-up.
                </p>
              </div>
            </div>

            <aside className="hidden lg:block">
              <div className="bg-white p-6 rounded-lg shadow">
                <h4 className="font-semibold text-gray-900 mb-3">
                  Quick Facts
                </h4>
                <ul className="text-gray-600 text-sm space-y-2">
                  <li>Languages: English, Hindi, Marathi</li>
                  <li>Clinic Location: Khargone Municipal Col., Khargone</li>
                  <li>Phone: +91 70000 56675</li>
                  <li>Appointments: Online & Walk-in</li>
                </ul>
              </div>

              <div className="mt-6 bg-white p-6 rounded-lg shadow">
                <h4 className="font-semibold text-gray-900 mb-3">
                  Professional Timeline
                </h4>
                <ol className="text-gray-600 text-sm space-y-3">
                  <li>
                    <strong>2010</strong> - MBBS completed
                  </li>
                  <li>
                    <strong>2015</strong> - MD & specialization
                  </li>
                  <li>
                    <strong>2016-2020</strong> - Clinical practice in pediatric
                    allergy
                  </li>
                  <li>
                    <strong>2021</strong> - Fellowship in Allergy & Immunology
                  </li>
                </ol>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Need expert allergy care for your child?
          </h3>
          <p className="text-gray-700 mb-6">
            Speak directly with our clinic staff to schedule your consultation with Dr. Vikas Talware for allergy and child care services.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
          >
         Call to Book an Appointment
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
