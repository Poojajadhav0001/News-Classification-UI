import "./FilterTabs.css";

const categories = ["All", "Automotive", "Non-Automotive"];

function FilterTabs({ activeCategory, setActiveCategory }) {
  return (
    <div className="filter-tabs" role="tablist" aria-label="Category filter">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={activeCategory === category ? "active" : ""}
          onClick={() => setActiveCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default FilterTabs;
