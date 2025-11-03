import React from "react";
import { Product } from "../types";
import ProductCard from "./ProductCard";

const ProductList: React.FC<{ products: Product[] }> = ({ products }) => {
  if (!products.length) return <p>Không có sản phẩm.</p>;

  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
};

export default ProductList;
