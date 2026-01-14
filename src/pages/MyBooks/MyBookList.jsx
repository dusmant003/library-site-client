import { useState } from "react";
import ReturnBookModal from "../../modals/ReturnBookModal";
import MyBooksBanner from "./MyBooksBanner";
import ReadingSummary from "./ReadingSummary";

const issuedBooksData = [
    {
        id: 1,
        title: "Clean Code",
        author: "Robert C. Martin",
        issueDate: "10 Jan 2026",
        returnDate: "25 Jan 2026",
        status: "Issued",
    },
    {
        id: 2,
        title: "Atomic Habits",
        author: "James Clear",
        issueDate: "12 Jan 2026",
        returnDate: "27 Jan 2026",
        status: "Pending",
    },
];

const MyBooksList = () => {
    const [books, setBooks] = useState(issuedBooksData);
    const [selectedBook, setSelectedBook] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openReturnModal = (book) => {
        setSelectedBook(book);
        setIsModalOpen(true);
    };

    const closeReturnModal = () => {
        setSelectedBook(null);
        setIsModalOpen(false);
    };

    const handleConfirmReturn = (book) => {
        setBooks((prev) =>
            prev.map((b) =>
                b.id === book.id ? { ...b, status: "Return Requested" } : b
            )
        );
        closeReturnModal();
    };

    return (
        <>
            <MyBooksBanner />
            <section className="py-20 bg-black text-white">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-10">My Issued Books</h2>

                    {books.length === 0 ? (
                        <div className="text-center text-white/60 py-20">
                            You have not issued any books yet.
                        </div>
                    ) : (
                        <div className="grid gap-8 md:grid-cols-2">
                            {books.map((book) => (
                                <div
                                    key={book.id}
                                    className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-lg"
                                >
                                    <h3 className="text-xl font-semibold">{book.title}</h3>
                                    <p className="text-white/60">{book.author}</p>

                                    <div className="mt-4 text-sm space-y-1 text-white/70">
                                        <p>📅 Issued On: {book.issueDate}</p>
                                        <p>⏳ Return By: {book.returnDate}</p>
                                    </div>

                                    <div className="flex items-center justify-between mt-6">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-semibold
                      ${book.status === "Issued"
                                                    ? "bg-green-500/20 text-green-400"
                                                    : book.status === "Pending"
                                                        ? "bg-yellow-500/20 text-yellow-400"
                                                        : "bg-blue-500/20 text-blue-400"
                                                }`}
                                        >
                                            {book.status}
                                        </span>

                                        {book.status === "Issued" && (
                                            <button
                                                onClick={() => openReturnModal(book)}
                                                className="text-blue-400 underline text-sm hover:text-blue-300"
                                            >
                                                Return Book →
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* RETURN BOOK MODAL */}
                <ReturnBookModal
                    isOpen={isModalOpen}
                    onClose={closeReturnModal}
                    book={selectedBook}
                    onConfirmReturn={handleConfirmReturn}
                />
            </section>
            <ReadingSummary/>
        </>

    );
};

export default MyBooksList;

