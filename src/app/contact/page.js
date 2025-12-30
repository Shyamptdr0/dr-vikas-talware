import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';

export const metadata = {
  title: 'Contact Us - Dr. Vikas Medical Clinic',
  description: 'Get in touch with Dr. Vikas clinic for appointments and inquiries',
};

export default function ContactPage() {
  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-50 to-white py-20">
        <div className="absolute -left-20 -top-20 w-96 h-96 bg-white/20 rounded-full blur-3xl" />
        <div className="absolute -right-32 -bottom-32 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl" />

        <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
            Get In Touch
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
            Contact Our Clinic
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Have questions or ready to book? Reach out to us today. We're here to help with your allergy care needs.
          </p>
        </div>
      </section>

      <ContactSection />
      <Footer />
    </main>
  );
}
