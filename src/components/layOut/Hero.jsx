import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const slides = [
    {
        title: "Welcome to Digital Library",
        desc: "Access thousands of books anytime, anywhere.",
        image:
            "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f",
    },
    {
        title: "Read. Learn. Grow.",
        desc: "Enhance your knowledge with our vast collection.",
        image:
            "https://images.unsplash.com/photo-1512820790803-83ca734da794",
    },
    {
        title: "Easy Book Issue System",
        desc: "Issue and manage books with one click.",
        image:
            "https://images.unsplash.com/photo-1507842217343-583bb7270b66",
    },
];

const HeroSlider = () => {
    const [current, setCurrent] = useState(0);

    //   useEffect(() => {
    //     const timer = setInterval(() => {
    //       setCurrent((prev) => (prev + 1) % slides.length);
    //     }, 3500);

    //     return () => clearInterval(timer);
    //   }, []);

    const prevSlide = () => {
        setCurrent(current === 0 ? slides.length - 1 : current - 1);
    };

    const nextSlide = () => {
        setCurrent((current + 1) % slides.length);
    };

    return (
        <div className="relative w-full lg:h-[100vh] h-[75vh] overflow-hidden">
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000
          ${index === current ? "opacity-100" : "opacity-0"}`}
                >
                    {/* BACKGROUND IMAGE */}
                    <img
                        src={slide.image}
                        alt=""
                        className="w-full h-full object-cover"
                    />

                    {/* OVERLAY */}
                    <div className="absolute inset-0 bg-black/70 flex items-center">
                        <div className="max-w-7xl mx-auto px-6 text-white">
                            <h1 className="text-3xl md:text-5xl font-bold mb-4">
                                {slide.title}
                            </h1>
                            <p className="max-w-xl text-gray-200 text-lg mb-6">
                                {slide.desc}
                            </p>

                            {/* KNOW MORE BUTTON */}
                            <Link
                                to="/books"
                                className="text-center mt-4 px-5 py-3 rounded-xl
              bg-gradient-to-r from-blue-600 to-indigo-600
              text-white font-semibold shadow-md
              transform transition-all duration-300 active:scale-95"
                            >
                                Know More →
                            </Link>
                        </div>
                    </div>
                </div>
            ))}

            {/* LEFT ARROW */}
            <button
                onClick={prevSlide}
                className="absolute left-5 top-1/2 -translate-y-1/2
        bg-white/30 hover:bg-white/50 text-white text-3xl
        w-12 h-12 rounded-full backdrop-blur"
            >
                ‹
            </button>

            {/* RIGHT ARROW */}
            <button
                onClick={nextSlide}
                className="absolute right-5 top-1/2 -translate-y-1/2
        bg-white/30 hover:bg-white/50 text-white text-3xl
        w-12 h-12 rounded-full backdrop-blur"
            >
                ›
            </button>

            {/* DOTS */}
            <div className="absolute bottom-6 w-full flex justify-center gap-3">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={`w-3 h-3 rounded-full transition-all
              ${index === current
                                ? "bg-white scale-125"
                                : "bg-white/50"
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroSlider;
