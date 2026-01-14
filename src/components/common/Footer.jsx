import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-t from-black via-[#0f172a] to-black relative overflow-hidden py-20 text-white">
      {/* GLOW EFFECT */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

        {/* LOGO & DESCRIPTION */}
        <div data-aos="fade-up">
          <h2 className="text-2xl font-bold mb-3 flex items-center gap-2">
            📚 <span>Library</span>
          </h2>
          <p className="text-white/70 text-sm">
            Your trusted library portal. Explore books, track your issues, and request returns seamlessly.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div data-aos="fade-up" data-aos-delay="100">
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-white/70 text-sm">
            <li><Link to="/home" className="hover:text-blue-400 transition-colors">Home</Link></li>
            <li><Link to="/books" className="hover:text-blue-400 transition-colors">Books</Link></li>
            <li><Link to="/my-books" className="hover:text-blue-400 transition-colors">My Books</Link></li>
            <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* CONTACT INFO */}
        <div data-aos="fade-up" data-aos-delay="200">
          <h3 className="font-semibold mb-3">Contact</h3>
          <p className="text-white/70 text-sm">123 Library Street</p>
          <p className="text-white/70 text-sm">Bhubaneswar, India</p>
          <p className="text-white/70 text-sm">Email: info@library.com</p>
          <p className="text-white/70 text-sm">Phone: +91 123 456 7890</p>
        </div>

        {/* SOCIAL ICONS + NEWSLETTER */}
        <div data-aos="fade-up" data-aos-delay="300">
          <h3 className="font-semibold mb-3">Stay Connected</h3>
          <div className="flex gap-4 mb-4 text-white/70">
            <Link to="#" className="hover:text-blue-500 transition-colors"><Facebook size={20} /></Link>
            <Link to="#" className="hover:text-sky-400 transition-colors"><Twitter size={20} /></Link>
            <Link to="#" className="hover:text-blue-600 transition-colors"><Linkedin size={20} /></Link>
            <Link to="#" className="hover:text-green-400 transition-colors"><MessageCircle  size={20} /></Link>
            <Link to="#" className="hover:text-pink-400 transition-colors"><Instagram size={20} /></Link>
          </div>
          <p className="text-white/70 text-sm mb-2">Subscribe for updates!</p>
          <input
            type="email"
            placeholder="Your email"
            className="mt-2 w-full p-2 rounded-md bg-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="mt-12 border-t border-white/20 pt-6 text-center text-white/50 text-sm" data-aos="fade-up">
        &copy; 2026 Library. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
