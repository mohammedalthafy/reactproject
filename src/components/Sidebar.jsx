import { useState, useEffect } from "react";

const Sidebar = ({ allData, setDisplayData }) => {
  // 1. Keep track of all active filter states in one object
  const [filters, setFilters] = useState({
    search: "",
    brand: "all",
    maxPrice: 100000, // Set this to a reasonably high default max price
  });

  // 2. Handle input changes and update the filter state
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // 3. Automatically trigger filtering whenever 'filters' or 'allData' changes
  useEffect(() => {
    let filtered = [...allData];

    // Filter by Search Term
    if (filters.search) {
      filtered = filtered.filter((item) =>
        item.name.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    // Filter by Brand
    if (filters.brand !== "all") {
      filtered = filtered.filter((item) => item.brand === filters.brand);
    }

    // Filter by Price
    filtered = filtered.filter((item) => Number(item.price) <= Number(filters.maxPrice));

    setDisplayData(filtered);
  }, [filters, allData, setDisplayData]);


  // --- Styles ---
  const sidebarStyle = {
    width: '200px',
    left: "0px",
    top: "70px",
    height: '100vh',
    backgroundColor: '#333',
    color: '#fff',
    padding: '20px',
    position: 'fixed',
    boxSizing: 'border-box'
  };

  const sectionStyle = { marginBottom: '25px' };
  const inputStyle = { width: '100%', padding: '6px', borderRadius: '4px', border: 'none', marginTop: '5px' };
  const selectStyle = { width: '100%', padding: '6px', borderRadius: '4px', border: 'none', marginTop: '5px' };

  return (
    <div style={sidebarStyle}>
      <h2>Filters</h2>
      <hr />

      {/* 1. SEARCH INPUT */}
      <div style={sectionStyle}>
        <label>Search</label>
        <input
          type="text"
          placeholder="Type to search..."
          value={filters.search}
          onChange={(e) => handleFilterChange("search", e.target.value)}
          style={inputStyle}
        />
      </div>

      {/* 2. BRAND FILTER (Dropdown) */}
      <div style={sectionStyle}>
        <label>Brand</label>
        <select
          value={filters.brand}
          onChange={(e) => handleFilterChange("brand", e.target.value)}
          style={selectStyle}
        >
          <option value="all">All Brands</option>
          <option value="Google Pixel 8">google</option>
          <option value="Apple">Apple</option>
          <option value="Samsung">Samsung</option>
        </select>
      </div>

      {/* 3. PRICE FILTER (Range Slider) */}
      <div style={sectionStyle}>
        <label>Max Price: ${filters.maxPrice}</label>
        <input
          type="range"
          min="0"
          max="2000" // Adjust based on your highest product price
          step="50"
          value={filters.maxPrice}
          onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
          style={{ width: '100%', marginTop: '5px' }}
        />
      </div>
      
      {/* 4. RESET BUTTON */}
      <button 
        onClick={() => setFilters({ search: "", brand: "all", maxPrice: 10000 })}
        style={{ width: '100%', padding: '8px', cursor: 'pointer', backgroundColor: '#555', color: '#fff', border: 'none', borderRadius: '4px' }}
      >
        Clear Filters
      </button>
    </div>
  );
};

export default Sidebar;