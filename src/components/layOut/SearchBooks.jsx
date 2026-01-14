import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Search } from "lucide-react";

const booksData = [
  {
    id: 1,
    title: "Clean Code",
    author: "Robert C. Martin",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c",
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794",
  },
  {
    id: 3,
    title: "Deep Work",
    author: "Cal Newport",
    image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc",
  },
  {
    id: 4,
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f",
  },
];

const SearchBooks = () => {
  const [query, setQuery] = useState("");

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  // 🔍 FILTER LOGIC
  const filteredBooks = booksData.filter(
    (book) =>
      book.title.toLowerCase().includes(query.toLowerCase()) ||
      book.author.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="relative py-24 bg-[#020617] overflow-hidden">
      {/* GLOW */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
      <div className="absolute top-40 -right-24 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 text-white">

        {/* HEADING */}
        <div className="text-center" data-aos="fade-up">
          <h2 className="text-4xl font-bold">Search Books</h2>
          <p className="text-white/70 mt-3">
            Find books instantly by name or author
          </p>
        </div>

        {/* SEARCH BAR */}
        <div
          data-aos="zoom-in"
          className="mt-12 max-w-3xl mx-auto flex items-center gap-3
          bg-white/10 backdrop-blur-xl rounded-2xl p-3 shadow-2xl"
        >
          <Search className="text-white/70 ml-2" size={22} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search book name or author..."
            className="flex-1 bg-transparent outline-none
            text-white placeholder:text-white/50 px-3"
          />
        </div>

        {/* SEARCH RESULT */}
        <div
          data-aos="fade-up"
          data-aos-delay="200"
          className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {query && filteredBooks.length === 0 && (
            <p className="col-span-full text-center text-white/60">
              No books found
            </p>
          )}

          {filteredBooks.map((book) => (
            <div
              key={book.id}
              className="group bg-white/10 backdrop-blur-lg
              rounded-2xl overflow-hidden shadow-xl
              transition-all duration-300 hover:-translate-y-2"
            >
              <div className="h-44 overflow-hidden">
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-full h-full object-cover
                  transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-4">
                <h3 className="text-lg font-semibold">{book.title}</h3>
                <p className="text-sm text-white/70">{book.author}</p>

                <div className="mt-4 flex justify-end">
                  <span className="text-blue-400 text-sm underline cursor-pointer hover:text-blue-300">
                    View Details →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SearchBooks;
