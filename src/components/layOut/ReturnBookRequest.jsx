import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const issuedBooks = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    issueDate: "12 Jan 2026",
    status: "Issued",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794",
  },
  {
    id: 2,
    title: "Clean Code",
    author: "Robert C. Martin",
    issueDate: "08 Jan 2026",
    status: "Issued",
    image:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c",
  },
];

const ReturnBookRequest = () => {
  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-black to-[#020617] text-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADING */}
        <div className="text-center mb-14" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold">
            Return Book Request
          </h2>
          <p className="text-white/60 mt-3">
            Request return for your issued books
          </p>
        </div>

        {/* ISSUED BOOKS LIST */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {issuedBooks.map((book, index) => (
            <div
              key={book.id}
              data-aos="fade-up"
              data-aos-delay={index * 200}
              className="group rounded-2xl overflow-hidden
              bg-white/10 backdrop-blur-lg shadow-xl
              hover:-translate-y-2 transition-all duration-500"
            >
              {/* IMAGE */}
              <div className="h-44 overflow-hidden">
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-full h-full object-cover
                  group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* CONTENT */}
              <div className="p-5 space-y-3">
                <h3 className="text-lg font-semibold">{book.title}</h3>
                <p className="text-sm text-white/70">{book.author}</p>

                <div className="flex justify-between text-sm text-white/60">
                  <span>Issued: {book.issueDate}</span>
                  <span className="px-2 py-0.5 rounded-full bg-green-500/20 text-green-400">
                    {book.status}
                  </span>
                </div>

                {/* ACTION */}
                <button
                  className="w-full mt-4 py-2 rounded-lg
                  bg-gradient-to-r from-indigo-500 to-purple-600
                  hover:scale-[1.02] transition-transform text-sm font-medium"
                >
                  Request Return
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ReturnBookRequest;
