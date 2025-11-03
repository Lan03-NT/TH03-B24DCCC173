import React, { useMemo, useState } from "react";
import { useProducts } from "../context/ProductContext";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import ProductList from "../components/ProductList";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 6;

const Home: React.FC = () => {
  const { state } = useProducts();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tất cả");
  const [minPrice, setMinPrice] = useState<number | "">("");
  const [maxPrice, setMaxPrice] = useState<number | "">("");
  const [page, setPage] = useState(1);

  // filtered list
  const filtered = useMemo(() => {
    let list = state.products.slice();

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter((p) => p.ten.toLowerCase().includes(q));
    }
    if (category !== "Tất cả") {
      list = list.filter((p) => p.danhMuc === category);
    }
    if (minPrice !== "") {
      list = list.filter((p) => p.gia >= Number(minPrice));
    }
    if (maxPrice !== "") {
      list = list.filter((p) => p.gia <= Number(maxPrice));
    }
    return list;
  }, [state.products, query, category, minPrice, maxPrice]);

  // pagination
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const paged = filtered.slice(start, start + PAGE_SIZE);

  // reset page when filters change
  React.useEffect(() => {
    setPage(1);
  }, [query, category, minPrice, maxPrice]);

  return (
    <div>
      <SearchBar query={query} setQuery={setQuery} />
      <FilterBar
        category={category}
        setCategory={setCategory}
        minPrice={minPrice}
        maxPrice={maxPrice}
        setMinPrice={setMinPrice}
        setMaxPrice={setMaxPrice}
      />

      <ProductList products={paged} />

      <Pagination
        totalItems={total}
        pageSize={PAGE_SIZE}
        currentPage={currentPage}
        onPageChange={(p) => setPage(p)}
      />
    </div>
  );
};

export default Home;
