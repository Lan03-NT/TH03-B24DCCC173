import React, { useState } from "react";
import { Category } from "../types";

type Props = {
  category: string;
  setCategory: (c: string) => void;
  minPrice?: number | "";
  maxPrice?: number | "";
  setMinPrice: (v: number | "") => void;
  setMaxPrice: (v: number | "") => void;
};

const categories: (Category | "Tất cả")[] = [
  "Tất cả",
  "Điện tử",
  "Quần áo",
  "Đồ ăn",
  "Sách",
  "Khác",
];

const FilterBar: React.FC<Props> = ({
  category,
  setCategory,
  minPrice,
  maxPrice,
  setMinPrice,
  setMaxPrice,
}) => {
  return (
    <div
      style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}
    >
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <input
        type="number"
        placeholder="Giá min"
        value={minPrice === "" ? "" : minPrice}
        onChange={(e) =>
          setMinPrice(e.target.value === "" ? "" : Number(e.target.value))
        }
      />
      <input
        type="number"
        placeholder="Giá max"
        value={maxPrice === "" ? "" : maxPrice}
        onChange={(e) =>
          setMaxPrice(e.target.value === "" ? "" : Number(e.target.value))
        }
      />
      <button
        onClick={() => {
          setCategory("Tất cả");
          setMinPrice("");
          setMaxPrice("");
        }}
      >
        Reset
      </button>
    </div>
  );
};

export default FilterBar;
