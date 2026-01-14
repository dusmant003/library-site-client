import { Link } from "react-router-dom";

const MyBooksBanner = () => {
    return (
        <section className="relative h-[260px] md:h-[320px] flex items-center justify-center text-white overflow-hidden">

            {/* BACKGROUND IMAGE */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f')",
                }}
            />

            {/* DARK OVERLAY */}
            <div className="absolute inset-0 bg-black/60" />

            {/* CONTENT */}
            <div className="relative z-10 text-center px-4">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                    My Books
                </h1>
                {/* BREADCRUMB */}
                <div className="mt-4 text-sm text-white/80">
                    <Link to="/" className="hover:text-blue-400 transition-colors">
                        Home
                    </Link>
                    <span className="mx-2">/</span>
                    <span className="text-blue-400">My Books List</span>
                </div>
            </div>
        </section>
    );
};

export default MyBooksBanner;
