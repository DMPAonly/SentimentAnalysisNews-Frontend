import React, { useEffect, useState } from "react";

const sentimentColor = {
  Positive: "bg-green-100 text-green-700",
  Negative: "bg-red-100 text-red-700",
  Neutral: "bg-yellow-100 text-yellow-700",
};

export default function NewsSentimentPage() {
  const [articles, setArticles] = useState([]);
  const [filteredCategory, setFilteredCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    //fetch("http://127.0.0.1:5000/api/news")
      fetch("https://sentimentanalysisnews-backend.onrender.com/api/news")//added
      .then((res) => res.json())
      .then((data) => {
        setArticles(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Failed to fetch news:", error);
        setLoading(false);
      });
  }, []);

  const categories = [
    "All",
    "India",
    "World",
    "Asia",
    "UK",
    "Business",
    "Health",
    "Science",
    "Climate",
  ];

  const filteredArticles =
    filteredCategory === "All"
      ? articles
      : articles.filter(
          (article) =>
            article.category?.toLowerCase() === filteredCategory.toLowerCase()
        );

  return (
    <div className="bg-white min-h-screen text-gray-900 font-sans">
      {/* Top Navbar */}
      <header className="bg-red-700 text-white">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-4">
          <h1 className="text-3xl font-bold">1TAP NEWS</h1>
          <button className="text-sm underline">Sign In</button>
        </div>
        <nav className="bg-red-600 text-sm font-medium px-4 py-2 flex flex-wrap gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-2 py-1 rounded ${
                filteredCategory === cat
                  ? "bg-white text-red-600 font-bold"
                  : "hover:underline"
              }`}
              onClick={() => setFilteredCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </nav>
      </header>

      {/* Main Layout */}
      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6 px-4 py-6">
        {/* Main Articles */}
        <section className="lg:col-span-3 space-y-6">
          {loading ? (
            <p>Loading news...</p>
          ) : (
            filteredArticles.map((article, index) => (
              <article key={index} className="border-b pb-6">
                <h2 className="text-2xl font-bold mb-2">{article.title}</h2>
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-2">
                  {article.category && (
                    <span className="bg-gray-200 text-gray-800 px-2 py-1 rounded">
                      {article.category}
                    </span>
                  )}
                  {article.published && <span>{article.published}</span>}
                  {article.sentiment && (
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${sentimentColor[article.sentiment]}`}
                    >
                      Sentiment: {article.sentiment}
                    </span>
                  )}
                </div>
                {article.image_url && (
                  <img
                    src={article.image_url}
                    alt="article visual"
                    className="w-full h-72 object-cover rounded"
                  />
                )}
                <p className="mt-3 text-gray-700 text-sm leading-relaxed">
                  {article.summary}
                </p>
              </article>
            ))
          )}
        </section>

        {/* Sidebar: Top Stories */}
        <aside className="space-y-4">
          <h3 className="text-xl font-semibold border-b pb-2">Top Stories</h3>
          {articles.slice(0, 5).map((article, idx) => (
            <div key={idx} className="border-b pb-3">
              <p className="text-sm font-medium">{article.title}</p>
              <p className="text-xs text-gray-500">{article.published}</p>
            </div>
          ))}
        </aside>
      </main>
    </div>
  );
}
