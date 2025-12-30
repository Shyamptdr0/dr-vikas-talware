import { HeroSection } from '@/components/hero-section';
import { ServicesSection } from '@/components/services-section';
import { ConditionsSection } from '@/components/conditions-section';
import { AboutSection } from '@/components/about-section';
import { TestimonialsSection } from '@/components/testimonials-section';
import { ContactSection } from '@/components/contact-section';
import { AppointmentCTA } from '@/components/appointment-cta';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ConditionsSection />
      <ServicesSection />
      <AboutSection />
      <TestimonialsSection />
      <AppointmentCTA />
      <ContactSection />
      <Footer />
    </main>
  );
}
