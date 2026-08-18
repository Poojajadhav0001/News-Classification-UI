import "./NewsList.css";

function NewsList({ news }) {
  if (!news.length) {
    return (
      <section className="empty-state">
        <p className="eyebrow">No Matches</p>
        <h3>No articles match the current search and filter.</h3>
        <p>Try a broader title search or switch back to the All category tab.</p>
      </section>
    );
  }

  return (
    <section className="news-grid">
      {news.map((item) => (
        <article className="news-card" key={item.url}>
          <img className="news-image" src={item.image} alt={item.title} />

          <div className="news-card-top">
            <span
              className={`category-pill ${item.classification.Category
                .toLowerCase()
                .replace(/[^a-z]+/g, "-")}`}
            >
              {item.classification.Category}
            </span>
            <span className="region-pill">{item.classification.Region}</span>
          </div>

          <div className="news-copy">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>

          <div className="tag-grid" aria-label="Classification tags">
            <div>
              <span>Category</span>
              <strong>{item.classification.Category}</strong>
            </div>
            <div>
              <span>Type</span>
              <strong>{item.classification.Type}</strong>
            </div>
            <div>
              <span>Focus Area</span>
              <strong>{item.classification.FocusArea}</strong>
            </div>
            <div>
              <span>Region</span>
              <strong>{item.classification.Region}</strong>
            </div>
          </div>

          <a
            className="read-more"
            href={item.url}
            target="_blank"
            rel="noreferrer"
          >
            Read article
          </a>
        </article>
      ))}
    </section>
  );
}

export default NewsList;
