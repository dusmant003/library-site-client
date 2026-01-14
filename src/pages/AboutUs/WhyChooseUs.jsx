const reasons = [
  "Fast & User Friendly",
  "Modern UI Experience",
  "Secure & Reliable",
  "Built for Students",
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-black text-white">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2
          data-aos="fade-up"
          className="text-3xl md:text-4xl font-bold mb-10"
        >
          Why Choose Us
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, i) => (
            <div
              key={i}
              data-aos="fade-up"
              data-aos-delay={i * 120}
              className="border border-white/10 rounded-xl p-6 text-white/70"
            >
              {reason}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
