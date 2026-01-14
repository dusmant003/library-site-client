import { X } from "lucide-react";

const IssueBookModal = ({ isOpen, onClose, book, onConfirm }) => {
  if (!isOpen || !book) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center">
      {/* OVERLAY */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* MODAL */}
      <div className="relative w-full max-w-md mx-4 bg-gradient-to-b from-[#0f172a] to-black rounded-2xl shadow-2xl border border-white/10 animate-scaleIn">
        {/* HEADER */}
        <div className="flex justify-between items-center p-5 border-b border-white/10">
          <h3 className="text-lg font-semibold text-white">
            Confirm Book Issue
          </h3>
          <button onClick={onClose} className="text-white/60 hover:text-white">
            <X size={20} />
          </button>
        </div>

        {/* CONTENT */}
        <div className="p-5 space-y-3 text-white/80">
          <p><span className="text-white font-medium">Book:</span> {book.title}</p>
          <p><span className="text-white font-medium">Author:</span> {book.author}</p>
          <p>
            <span className="text-white font-medium">Status:</span>{" "}
            <span className="text-green-400">{book.status}</span>
          </p>

          <div className="bg-white/5 p-3 rounded-lg text-xs text-white/60">
            Your issue request will be sent to admin for approval.
          </div>
        </div>

        {/* FOOTER */}
        <div className="p-5 border-t border-white/10 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2 rounded-lg border border-white/20 text-white/70 hover:bg-white/10"
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm(book)}
            className="flex-1 py-2 rounded-lg text-white font-medium bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-105 transition"
          >
            Confirm Issue
          </button>
        </div>
      </div>

      <style>
        {`
          @keyframes scaleIn {
            from { opacity: 0; transform: scale(0.9); }
            to { opacity: 1; transform: scale(1); }
          }
          .animate-scaleIn {
            animation: scaleIn 0.25s ease-out;
          }
        `}
      </style>
    </div>
  );
};

export default IssueBookModal;
