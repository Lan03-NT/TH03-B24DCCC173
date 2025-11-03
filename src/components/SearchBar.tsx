import React from "react";

type Props = {
  query: string;
  setQuery: (s: string) => void;
};

const SearchBar: React.FC<Props> = ({ query, setQuery }) => {
  return (
    <input
      type="text"
      placeholder="Tìm theo tên (real-time)..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      style={{
        padding: "8px",
        width: "100%",
        boxSizing: "border-box",
        marginBottom: 8,
      }}
    />
  );
};

export default SearchBar;
