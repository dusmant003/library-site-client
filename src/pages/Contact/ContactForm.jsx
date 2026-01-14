const ContactForm = () => {
  return (
    <section className="py-20 bg-[#020617] text-white">
      <div className="max-w-3xl mx-auto px-4" data-aos="fade-up">
        <h2 className="text-3xl font-bold text-center mb-10">Get in Touch</h2>

        <form className="space-y-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 rounded-xl bg-white/10 text-white placeholder-white/50 focus:ring-2 focus:ring-blue-500 outline-none transition"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-4 rounded-xl bg-white/10 text-white placeholder-white/50 focus:ring-2 focus:ring-blue-500 outline-none transition"
          />
          <input
            type="text"
            placeholder="Subject"
            className="w-full p-4 rounded-xl bg-white/10 text-white placeholder-white/50 focus:ring-2 focus:ring-blue-500 outline-none transition"
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            className="w-full p-4 rounded-xl bg-white/10 text-white placeholder-white/50 focus:ring-2 focus:ring-blue-500 outline-none transition resize-none"
          ></textarea>

          <button className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 font-semibold hover:scale-105 transition">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
