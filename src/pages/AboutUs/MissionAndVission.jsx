const MissionVision = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-[#020617] to-black text-white overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-4 grid gap-12 md:grid-cols-2">
        
        <div data-aos="fade-right">
          <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
          <p className="text-white/70 leading-relaxed">
            To simplify access to knowledge through a smart digital
            library experience.
          </p>
        </div>

        <div data-aos="fade-left">
          <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
          <p className="text-white/70 leading-relaxed">
            To become a trusted digital library platform for learners.
          </p>
        </div>

      </div>
    </section>
  );
};

export default MissionVision;
