import "./Header.css";

function Header({ stats }) {
  return (
    <header className="hero">
      <div className="hero-copy">
        <p className="eyebrow">News Dashboard</p>
        <h1>News classification UI.</h1>
        <p className="hero-description">
          Built with React using reusable components, state-based filtering, and
          structured AI-style output.
        </p>
      </div>

      <div className="hero-metrics" aria-label="News statistics">
        <article>
          <span>Total Articles</span>
          <strong>{stats.total}</strong>
        </article>
        <article>
          <span>Automotive</span>
          <strong>{stats.automotive}</strong>
        </article>
        <article>
          <span>Non-Automotive</span>
          <strong>{stats.nonAutomotive}</strong>
        </article>
        <article>
          <span>Visible Now</span>
          <strong>{stats.visible}</strong>
        </article>
      </div>
    </header>
  );
}

export default Header;
