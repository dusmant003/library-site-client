import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const issuedBooks = [
  {
    id: 1,
    title: "Clean Code",
    author: "Robert C. Martin",
    issueDate: "10 Jan 2026",
    returnDate: "17 Jan 2026",
    status: "Pending",
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    issueDate: "05 Jan 2026",
    returnDate: "19 Jan 2026",
    status: "Approved",
  },
  {
    id: 3,
    title: "Deep Work",
    author: "Cal Newport",
    issueDate: "01 Jan 2026",
    returnDate: "15 Jan 2026",
    status: "Rejected",
  },
];

const statusStyle = {
  Pending: "bg-yellow-500/20 text-yellow-400",
  Approved: "bg-green-500/20 text-green-400",
  Rejected: "bg-red-500/20 text-red-400",
};

const ViewIssuedBooks = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <section className="relative py-24 bg-[#020617] overflow-hidden">
      {/* GLOW EFFECT */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
      <div className="absolute top-40 -right-32 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 text-white">
        {/* HEADER */}
        <div className="text-center mb-14" data-aos="fade-up">
          <h2 className="text-4xl font-bold">My Issued Books</h2>
          <p className="mt-3 text-white/70">
            Track your issued books and request status
          </p>
        </div>

        {/* ISSUED BOOK CARDS */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {issuedBooks.map((book, index) => (
            <div
              key={book.id}
              data-aos="fade-up"
              data-aos-delay={index * 1000} // 👈 stagger 1 sec
              className="bg-white/10 backdrop-blur-xl
              rounded-2xl p-6 shadow-xl
              transition-all duration-300 hover:-translate-y-2"
            >
              <h3 className="text-xl font-semibold">{book.title}</h3>
              <p className="text-sm text-white/70 mt-1">{book.author}</p>

              <div className="mt-4 space-y-2 text-sm">
                <p>
                  <span className="text-white/60">Issue Date:</span>{" "}
                  {book.issueDate}
                </p>
                <p>
                  <span className="text-white/60">Return Date:</span>{" "}
                  {book.returnDate}
                </p>
              </div>

              {/* STATUS + ACTION */}
              <div className="mt-4 flex justify-between items-center">
                <span
                  className={`px-4 py-1 rounded-full text-xs font-medium
                  ${statusStyle[book.status]}`}
                >
                  {book.status}
                </span>

                {book.status === "Approved" && (
                  <button className="text-sm underline text-blue-400 hover:text-blue-300">
                    Return Request →
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {issuedBooks.length === 0 && (
          <p className="text-center text-white/60 mt-20">
            No issued books found
          </p>
        )}
      </div>
    </section>
  );
};

export default ViewIssuedBooks;
