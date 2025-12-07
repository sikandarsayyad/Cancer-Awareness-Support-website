import React, { useEffect, useState } from "react";

const Quotes = () => {
  const [quotes, setQuotes] = useState([]);

  const fetchQuotes = async () => {
    try {
      const response = await fetch("https://dummyjson.com/quotes");
      const data = await response.json();

      // Shuffle array and pick 4 unique quotes
      const shuffled = [...data.quotes].sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, 4);

      setQuotes(selected);
    } catch (error) {
      setQuotes([
        { id: 1, quote: "Unable to load quotes." },
        { id: 2, quote: "Please try again later." },
        { id: 3, quote: "Network error occurred." },
        { id: 4, quote: "Check your connection." },
      ]);
    }
  };

  useEffect(() => {
    fetchQuotes();
    const interval = setInterval(fetchQuotes, 8000); // Refresh every 8 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-10 px-6 bg-white text-center">
      <h2 className="text-2xl font-semibold text-pink-600 mb-6">
        Inspirational Quotes
      </h2>

      {/* QUOTES GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {quotes.map((q) => (
          <div
            key={q.id}
            className="bg-pink-50 border border-pink-100 p-4 rounded-xl shadow-sm"
          >
            <p className="text-gray-700 italic">“{q.quote}”</p>
            {q.author && (
              <p className="text-sm text-gray-500 mt-2">— {q.author}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Quotes;
