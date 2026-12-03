import React, { useState } from "react";

export default function SearchBar({ initialCity, units, onSearch, onToggleUnits }) {
  const [inputValue, setInputValue] = useState(initialCity);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSearch(inputValue.trim());
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Search city (e.g., Toronto, Whitby, London)..."
        aria-label="City name"
      />
      <button type="submit">Search</button>
      <button type="button" className="unit-toggle" onClick={onToggleUnits}>
        {units === "metric" ? "°C → °F" : "°F → °C"}
      </button>
    </form>
  );
}
