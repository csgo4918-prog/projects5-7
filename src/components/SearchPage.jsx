import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const handleInputChange = (e) => {
    const value = e.target.value;
    if (value) {
      setSearchParams({ q: value });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="section-box">
      <h2>Живой поиск</h2>
      <div className="nav-links">
        <Link to="/" className="link-btn">На главную</Link>
      </div>
      <input
        type="text"
        value={query}
        onChange={handleInputChange}
        placeholder="Печатайте для поиска..."
        className="custom-input"
      />
      <div className="search-results">
        <p>Текущий запрос: <strong>{query}</strong></p>
      </div>
    </div>
  );
}

export default SearchPage;