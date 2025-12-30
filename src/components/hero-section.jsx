"use client";

export function HeroSection() {
  const stats = [
    { number: "10+", label: "Years of Experience" },
    { number: "5000+", label: "Happy Patients" },
    { number: "98%", label: "Success Rate" },
    { number: "24/7", label: "Support Available" },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-100 to-white">
      {/* Background blobs */}
      <div className="absolute -left-32 -top-32 w-[28rem] h-[28rem] bg-blue-300/30 rounded-full blur-3xl" />
      <div className="absolute -right-32 -bottom-32 w-[28rem] h-[28rem] bg-blue-400/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center mb-16">

          {/* Doctor Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Gradient ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-400 to-blue-600 blur-lg opacity-60" />

              <div className="relative w-[280px] h-[360px] md:w-[340px] md:h-[420px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="/vikas.png"
                  alt="Dr. Vikas Talware"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Doctor Card */}
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur rounded-2xl px-6 py-4 shadow-xl border border-blue-100 w-[90%]">
                <h3 className="text-lg font-bold text-gray-900">
                  Dr. Vikas Talware
                </h3>
                <p className="text-sm font-semibold text-blue-600 mb-1">
                  MD, MBBS
                </p>
                <div className="text-xs text-gray-600 space-y-0.5">
                  <p>✓ Allergy & Immunology</p>
                  <p>✓ Pediatric Specialist</p>
                  <p>✓ Asthma Management</p>
                </div>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-5">
              🩺 Trusted Allergy & Pediatric Specialist
            </span>

            <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Gentle Care for <br />
              <span className="text-blue-600">
                Healthy Breathing & Happy Childhood
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0">
              Expert diagnosis and treatment for allergies, asthma, and pediatric
              conditions using advanced allergy testing for children and adults.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <a
                href="/contact"
                className="px-8 py-4 rounded-xl bg-blue-600 text-white font-bold shadow-lg hover:bg-blue-700 hover:shadow-xl transition"
              >
                Book Appointment
              </a>
              <a
                href="/contact"
                className="px-8 py-4 rounded-xl bg-white text-blue-600 font-bold border-2 border-blue-600 hover:bg-blue-50 transition"
              >
                Call Now
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start text-sm text-gray-600">
              {[
                "Board Certified",
                "Insurance Accepted",
                "Child-Friendly Clinic",
              ].map((item, i) => (
                <span
                  key={i}
                  className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border"
                >
                  <span className="text-green-500">✔</span>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="rounded-2xl bg-white/90 backdrop-blur p-6 shadow-lg border border-blue-100 hover:-translate-y-1 transition"
            >
              <div className="text-4xl font-extrabold text-blue-600 mb-2">
                {stat.number}
              </div>
              <div className="text-sm font-semibold text-gray-600">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
