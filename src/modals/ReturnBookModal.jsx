import { X } from "lucide-react";

const ReturnBookModal = ({
    isOpen,
    onClose,
    book,
    onConfirmReturn,
}) => {
    if (!isOpen || !book) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">

            {/* BACKDROP */}
            <div
                onClick={onClose}
                className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            ></div>

            {/* MODAL */}
            <div className="relative z-10 w-full max-w-md bg-[#020617] text-white rounded-2xl shadow-2xl p-6 animate-scaleIn">

                {/* HEADER */}
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold">Return Book</h2>
                    <button
                        onClick={onClose}
                        className="text-white/60 hover:text-white"
                    >
                        <X />
                    </button>
                </div>

                {/* BOOK INFO */}
                <div className="bg-white/10 rounded-xl p-4 space-y-2">
                    <p className="text-lg font-medium">{book.title}</p>
                    <p className="text-white/60 text-sm">{book.author}</p>

                    <div className="text-sm mt-2 space-y-1">
                        <p>📅 Issued: {book.issueDate}</p>
                        <p>⏳ Return by: {book.returnDate}</p>
                    </div>
                </div>

                {/* WARNING */}
                <p className="text-yellow-400 text-sm mt-4">
                    ⚠️ Once returned, you cannot undo this action.
                </p>

                {/* ACTIONS */}
                <div className="flex justify-end gap-4 mt-6">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={() => onConfirmReturn(book)}
                        className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition font-semibold"
                    >
                        Confirm Return
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ReturnBookModal;
