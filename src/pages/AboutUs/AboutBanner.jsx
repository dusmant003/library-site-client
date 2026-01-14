import { Link } from "react-router-dom";

const AboutBanner = () => {
  return (
    <section className="relative h-[60vh] flex items-center justify-center text-white">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1524995997946-a1c2e315a42f)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 text-center max-w-3xl px-4">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          About Our Library
        </h1>
        <p className="mt-4 text-white/70 text-lg">
          A smart digital library built for modern learners
        </p>
        <p className="mt-2 text-white/50">  <Link to="/" className="hover:text-blue-400 transition-colors">
          Home
        </Link>/ About Us</p>
      </div>
    </section>
  );
};

export default AboutBanner;
