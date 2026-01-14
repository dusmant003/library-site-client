import { BookOpen, Users, RotateCcw, Star } from "lucide-react";

const stats = [
  { icon: BookOpen, label: "Total Books", value: "1,250+" },
  { icon: Users, label: "Active Readers", value: "540+" },
  { icon: RotateCcw, label: "Issued Today", value: "86" },
  { icon: Star, label: "Top Rated", value: "320+" },
];

const LibraryStats = () => {
  return (
    <section className="py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item, i) => (
          <div
            key={i}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center hover:scale-105 transition"
          >
            <item.icon className="w-10 h-10 mx-auto text-blue-400" />
            <h3 className="text-3xl font-bold mt-4">{item.value}</h3>
            <p className="text-white/60 mt-1">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LibraryStats;
