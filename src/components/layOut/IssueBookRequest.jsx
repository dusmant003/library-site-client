import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const IssueBookRequest = () => {
  const [form, setForm] = useState({
    bookName: "",
    author: "",
    days: "7",
  });

  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Book issue request submitted (demo)");
    setForm({ bookName: "", author: "", days: "7" });
  };

  return (
    <section className="relative py-24 bg-gradient-to-b from-black to-[#020617] overflow-hidden">
      
      {/* GLOW */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
      <div className="absolute top-40 -right-32 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 text-white">

        {/* HEADER */}
        <div className="text-center mb-14" data-aos="fade-up">
          <h2 className="text-4xl font-bold">
            Request a Book Issue
          </h2>
          <p className="mt-3 text-white/70">
            Fill the form to request your book instantly
          </p>
        </div>

        {/* FORM CARD */}
        <div
          data-aos="zoom-in"
          className="max-w-3xl mx-auto
          bg-white/10 backdrop-blur-xl
          rounded-3xl p-8 shadow-2xl"
        >
          <form
            onSubmit={handleSubmit}
            className="grid gap-6 sm:grid-cols-2"
          >
            {/* BOOK NAME */}
            <div>
              <label className="block text-sm text-white/70 mb-1">
                Book Name
              </label>
              <input
                type="text"
                name="bookName"
                value={form.bookName}
                onChange={handleChange}
                required
                placeholder="Enter book name"
                className="w-full bg-transparent border border-white/20
                rounded-xl px-4 py-3 outline-none
                focus:border-blue-500"
              />
            </div>

            {/* AUTHOR */}
            <div>
              <label className="block text-sm text-white/70 mb-1">
                Author
              </label>
              <input
                type="text"
                name="author"
                value={form.author}
                onChange={handleChange}
                required
                placeholder="Enter author name"
                className="w-full bg-transparent border border-white/20
                rounded-xl px-4 py-3 outline-none
                focus:border-blue-500"
              />
            </div>

            {/* DAYS */}
            <div>
              <label className="block text-sm text-white/70 mb-1">
                Issue Duration
              </label>
              <select
                name="days"
                value={form.days}
                onChange={handleChange}
                className="w-full bg-transparent border border-white/20
                rounded-xl px-4 py-3 outline-none
                focus:border-blue-500"
              >
                <option value="7">7 Days</option>
                <option value="14">14 Days</option>
                <option value="21">21 Days</option>
              </select>
            </div>

            {/* SUBMIT */}
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full py-3 rounded-xl font-semibold
                bg-gradient-to-r from-blue-600 to-indigo-600
                shadow-xl transition-all duration-300
                hover:scale-105"
              >
                Submit Request →
              </button>
            </div>
          </form>
        </div>

        {/* NOTE */}
        <p
          data-aos="fade-up"
          data-aos-delay="300"
          className="text-center text-white/50 text-sm mt-6"
        >
          * This is a request only. Admin approval required.
        </p>

      </div>
    </section>
  );
};

export default IssueBookRequest;
