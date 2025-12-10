import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [shoes, setShoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterSize, setFilterSize] = useState("ALL");
  const [sortBy, setSortBy] = useState("name");
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchShoes = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/snkrs');
      if (!response.ok) {
        throw new Error('Failed to fetch SNKRS data');
      }
      const data = await response.json();
      setShoes(data.shoes || []);
      setLastUpdated(new Date().toLocaleString());
    } catch (err) {
      setError(err.message);
      console.error('Error fetching shoes:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchShoes();
    const interval = setInterval(fetchShoes, 300000);
    return () => clearInterval(interval);
  }, []);

  const filteredAndSortedShoes = shoes
    .filter(shoe => {
      const matchesSearch = shoe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           shoe.skus.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSize = filterSize === "ALL" || shoe.size === filterSize;
      return matchesSearch && matchesSize;
    })
    .sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      } else if (sortBy === "price") {
        const priceA = parseFloat(a.price.replace(/[^0-9.]/g, '')) || 0;
        const priceB = parseFloat(b.price.replace(/[^0-9.]/g, '')) || 0;
        return priceA - priceB;
      } else if (sortBy === "launch") {
        return (a.launch_date || '').localeCompare(b.launch_date || '');
      }
      return 0;
    });

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1 className="app-title">🔥 SNKRS Monitor</h1>
          <p className="app-subtitle">Track Nike SNKRS releases in real-time</p>
        </div>
      </header>

      <div className="controls-panel">
        <div className="controls-container">
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="Search by name or SKU..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-container">
            <label htmlFor="size-filter">Size:</label>
            <select
              id="size-filter"
              className="filter-select"
              value={filterSize}
              onChange={(e) => setFilterSize(e.target.value)}
            >
              <option value="ALL">All</option>
              <option value="MEN">Men</option>
              <option value="WOMEN">Women</option>
              <option value="BOYS">Boys</option>
            </select>
          </div>

          <div className="filter-container">
            <label htmlFor="sort-select">Sort:</label>
            <select
              id="sort-select"
              className="filter-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="name">Name</option>
              <option value="price">Price</option>
              <option value="launch">Launch Date</option>
            </select>
          </div>

          <button className="refresh-button" onClick={fetchShoes} disabled={loading}>
            {loading ? '↻ Loading...' : '↻ Refresh'}
          </button>
        </div>

        <div className="info-bar">
          <span className="shoe-count">Showing {filteredAndSortedShoes.length} of {shoes.length} releases</span>
          {lastUpdated && <span className="last-update">Last updated: {lastUpdated}</span>}
        </div>
      </div>

      {loading && shoes.length === 0 ? (
        <div className="loading-container">
          <div className="loader"></div>
          <p>Loading SNKRS releases...</p>
        </div>
      ) : error ? (
        <div className="error-container">
          <p className="error-message">⚠️ {error}</p>
          <button className="retry-button" onClick={fetchShoes}>Retry</button>
        </div>
      ) : (
        <div className="container">
          {filteredAndSortedShoes.length === 0 ? (
            <div className="no-results">
              <p>No shoes found matching your criteria</p>
            </div>
          ) : (
            filteredAndSortedShoes.map((shoe, index) => (
              <div className="card" key={shoe.id || index}>
                <div className="card-header">
                  <img src={shoe.image} alt={shoe.name} loading="lazy" />
                </div>
                <div className="card-body">
                  <div className="shoe-name">
                    {shoe.size === "BOYS" && <p className="tag tag-teal">BOYS</p>}
                    {shoe.size === "MEN" && <p className="tag tag-red">MEN</p>}
                    {shoe.size === "WOMEN" && <p className="tag tag-purple">WOMEN</p>}
                    <h2 className="title">{shoe.name.toUpperCase()}</h2>
                    <h3 className="shoe-skus">{shoe.skus}</h3>
                  </div>
                  <p className="center-bold shoe-price">{shoe.price}</p>
                  <div className="cope-details-container">
                    {shoe.launch_date !== "NO LAUNCH" && (
                      <>
                        <div className="cope-details">
                          <p className="bold">Launch Date</p>
                          <p>{shoe.launch_date}</p>
                        </div>
                        <div className="cope-details">
                          <p className="bold">Launch Type</p>
                          <p>{shoe.launch_type}</p>
                        </div>
                        <div className="cope-details">
                          <p className="bold">Start Time</p>
                          <p>{shoe.start_time}</p>
                        </div>
                      </>
                    )}
                    {shoe.launch_type === "DAN" && (
                      <div className="cope-details">
                        <p className="bold">Duration</p>
                        <p>{shoe.duration}</p>
                      </div>
                    )}
                    {shoe.publish_date !== "NO PUBLISH" && (
                      <div className="cope-details">
                        <p className="bold">Publish Date</p>
                        <p>{shoe.publish_date}</p>
                      </div>
                    )}
                    {shoe.release_date !== "NO RELEASE" && (
                      <div className="cope-details">
                        <p className="bold">Release Date</p>
                        <p>{shoe.release_date}</p>
                      </div>
                    )}
                  </div>
                  {shoe.stock !== "NO STOCK BITCHES" ? (
                    <div className="stock-container">
                      <p className="stock-title">Stock</p>
                      <div className="stock-list">
                        {Array.isArray(shoe.stock) && shoe.stock.map((stock, idx) => {
                          const level = stock[0];
                          const info = stock[1];
                          return (
                            <div className="stock" key={idx}>
                              <p className={`${level.toLowerCase()} bold`}>{info}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="stock-container">
                      <p className="stock-title">NO STOCK TQ</p>
                    </div>
                  )}
                  <p className="center-bold">Made In {shoe.made_in}</p>
                  <div className="lft-container">
                    <p className="last-fetch-time">API Last Update</p>
                    <p className="last-fetch-time">{shoe.last_fetch_time}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default App;
