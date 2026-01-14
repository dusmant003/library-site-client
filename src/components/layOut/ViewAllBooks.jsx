import { Link } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const books = [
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
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f",
  },
  {
    id: 4,
    title: "Deep Work",
    author: "Cal Newport",
    image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc",
  },
];

const ViewAllBooks = () => {
  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  // 🔥 AOS DIRECTION LOGIC
  const getAosAnimation = (index) => {
    if (index === 0) return "fade-right";
    if (index === 3) return "fade-left";
    return "fade-up"; // middle 2 cards
  };

  return (
    <section className="relative py-20 bg-gradient-to-b from-[#0f172a] to-black text-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADING */}
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <div className="text-center mb-6 md:mb-14">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Explore Our Books
            </h2>
            <p className="text-white/70 mt-3">
              Handpicked books for your learning journey
            </p>
          </div>

          <div>
            <button className="border-b border-gray-500 text-sm md:text-base hover:text-white">
              View More Books →
            </button>
          </div>
        </div>

        {/* BOOK GRID */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 perspective-1000">
          {books.map((book, index) => (
            <div
              key={book.id}
              data-aos={getAosAnimation(index)}
              data-aos-delay={index * 200}
              className="group relative rounded-2xl overflow-hidden
              bg-white/10 backdrop-blur-lg
              shadow-xl transition-all duration-500
              transform hover:-translate-y-2 hover:rotateX-3 hover:rotateY-3"
            >
              {/* IMAGE */}
              <div className="h-48 overflow-hidden">
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-full h-full object-cover
                  transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* CONTENT */}
              <div className="p-4 flex flex-col">
                <h3 className="text-lg font-semibold">{book.title}</h3>
                <p className="text-white/70 text-sm mt-1">{book.author}</p>

                <div className="mt-4 flex justify-end">
                  <Link
                    to="/books"
                    className="text-blue-400 text-sm font-medium underline hover:text-blue-300"
                  >
                    View Details →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ViewAllBooks;
