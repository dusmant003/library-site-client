const steps = [
  "Search your desired book",
  "Click on Issue Book",
  "Admin verifies request",
  "Collect & return on time",
];

const HowItWorks = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-[#020617] to-black text-white">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-10">
          How Library System Works
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-lg rounded-xl p-6"
            >
              <span className="text-blue-400 text-xl font-bold">
                0{i + 1}
              </span>
              <p className="mt-3 text-white/70">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
