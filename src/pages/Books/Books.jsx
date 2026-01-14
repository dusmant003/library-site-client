import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Search } from "lucide-react";
import IssueBookModal from "../../modals/IssueBookModal";
import BooksBanner from "./BooksBanner";
import LibraryStats from "./LibraryStats";
import HowItWorks from "./HowItWorks";

const booksData = [
    {
        id: 1,
        title: "Clean Code",
        author: "Robert C. Martin",
        status: "Available",
        image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c",
    },
    {
        id: 2,
        title: "Atomic Habits",
        author: "James Clear",
        status: "Issued",
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794",
    },
    {
        id: 3,
        title: "Deep Work",
        author: "Cal Newport",
        status: "Available",
        image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc",
    },
];

const Books = () => {
    const [search, setSearch] = useState("");
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedBook, setSelectedBook] = useState(null);

    useEffect(() => {
        AOS.init({ duration: 900, once: true });
    }, []);

    const filteredBooks = booksData.filter(
        (book) =>
            book.title.toLowerCase().includes(search.toLowerCase()) ||
            book.author.toLowerCase().includes(search.toLowerCase())
    );

    const handleIssueClick = (book) => {
        setSelectedBook(book);
        setModalOpen(true);
    };

    const handleConfirmIssue = (book) => {
        console.log("Issue request sent:", book);
        setModalOpen(false);
    };

    return (
        <>
            {/* BANNER */}
            <BooksBanner />

            <section className="py-20 bg-gradient-to-b from-black to-[#020617] text-white min-h-screen">
                <div className="max-w-7xl mx-auto px-4">

                    {/* PAGE SUBTITLE */}
                    <div className="text-center mb-12" data-aos="fade-up">
                        <h2 className="text-3xl md:text-4xl font-bold">Explore Books</h2>
                        <p className="text-white/60 mt-3">
                            Search and issue books from our digital library
                        </p>
                    </div>

                    {/* SEARCH */}
                    <div
                        className="max-w-xl mx-auto mb-14 relative"
                        data-aos="fade-up"
                        data-aos-delay="100"
                    >
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                        <input
                            type="text"
                            placeholder="Search by book title or author..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 rounded-xl
              bg-white/10 backdrop-blur-md
              text-white placeholder-white/40
              focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* BOOKS GRID */}
                    {filteredBooks.length === 0 ? (
                        <div className="text-center text-white/60 mt-20">
                            😕 No books found
                        </div>
                    ) : (
                        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                            {filteredBooks.map((book, index) => (
                                <div
                                    key={book.id}
                                    data-aos="fade-up"
                                    data-aos-delay={index * 150}
                                    className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden hover:-translate-y-2 transition-all"
                                >
                                    <img
                                        src={book.image}
                                        alt={book.title}
                                        className="h-48 w-full object-cover"
                                    />

                                    <div className="p-4 space-y-2">
                                        <h3 className="font-semibold text-lg">{book.title}</h3>
                                        <p className="text-sm text-white/70">{book.author}</p>

                                        <span
                                            className={`inline-block text-xs px-2 py-1 rounded-full ${book.status === "Available"
                                                    ? "bg-green-500/20 text-green-400"
                                                    : "bg-red-500/20 text-red-400"
                                                }`}
                                        >
                                            {book.status}
                                        </span>

                                        <button
                                            disabled={book.status !== "Available"}
                                            onClick={() => handleIssueClick(book)}
                                            className={`w-full mt-4 py-2 rounded-lg text-sm font-medium ${book.status === "Available"
                                                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-105"
                                                    : "bg-gray-600 cursor-not-allowed"
                                                } transition`}
                                        >
                                            Issue Book
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* MODAL */}
                <IssueBookModal
                    isOpen={modalOpen}
                    onClose={() => setModalOpen(false)}
                    book={selectedBook}
                    onConfirm={handleConfirmIssue}
                />
            </section>
            <LibraryStats />
            <HowItWorks/>
        </>
    );
};

export default Books;
