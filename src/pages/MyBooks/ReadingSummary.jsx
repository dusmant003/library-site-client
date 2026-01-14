const summary = [
  { label: "Total Issued", value: 5 },
  { label: "Currently Issued", value: 2 },
  { label: "Returned", value: 3 },
  { label: "Pending", value: 1 },
];

const ReadingSummary = () => {
  return (
    <section className="py-20 bg-[#020617] text-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-10 text-center">
          Your Reading Summary
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {summary.map((item, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center hover:scale-105 transition"
            >
              <h3 className="text-4xl font-bold text-blue-400">
                {item.value}
              </h3>
              <p className="text-white/60 mt-2">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReadingSummary;
