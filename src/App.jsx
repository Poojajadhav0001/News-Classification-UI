import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import FilterTabs from "./components/FilterTabs";
import NewsList from "./components/NewsList";
import newsData, {
  AI_CLASSIFICATION_PROMPT,
  classifyArticle,
} from "./data/newsData";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const classifiedNews = newsData.map((article) => ({
    ...article,
    classification: classifyArticle(article),
  }));

  const filteredNews = classifiedNews.filter((article) => {
    const matchesSearch = article.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchesCategory =
      activeCategory === "All" ||
      article.classification.Category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const stats = {
    total: classifiedNews.length,
    automotive: classifiedNews.filter(
      (article) => article.classification.Category === "Automotive"
    ).length,
    nonAutomotive: classifiedNews.filter(
      (article) => article.classification.Category === "Non-Automotive"
    ).length,
    visible: filteredNews.length,
  };

  return (
    <main className="app-shell">
      <Header stats={stats} />

      <section className="controls-panel">
        <div className="controls-copy">
          
          <h2>News UI with search, filter, and AI classification</h2>
          <p className="controls-description">
            This app displays news articles, filters them by title and category, and
            shows a simulated AI classification for each item.
          </p>
        </div>

        <div className="controls-row">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <FilterTabs
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />
        </div>
      </section>

      <section className="prompt-panel" aria-label="AI prompt design">
        <div>
          <p className="section-label">Prompt Design</p>
          <h3>Sample prompt</h3>
        </div>
        <pre>{AI_CLASSIFICATION_PROMPT}</pre>
      </section>

      <NewsList news={filteredNews} />
    </main>
  );
}

export default App;
