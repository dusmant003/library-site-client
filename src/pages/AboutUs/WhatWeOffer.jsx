const features = [
  "Smart Book Search",
  "Online Issue & Return",
  "Admin Approval System",
  "Secure User Accounts",
];

const WhatWeOffer = () => {
  return (
    <section className="py-24 bg-[#020617] text-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2
          data-aos="fade-up"
          className="text-3xl md:text-4xl font-bold text-center mb-12"
        >
          What We Offer
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, i) => (
            <div
              key={i}
              data-aos="fade-up"
              data-aos-delay={i * 150}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center hover:scale-105 transition"
            >
              <p className="text-lg font-medium">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeOffer;
