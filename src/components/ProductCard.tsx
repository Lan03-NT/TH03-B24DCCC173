import React from "react";
import { Product } from "../types";
import { Link, useNavigate } from "react-router-dom";
import { useProducts } from "../context/ProductContext";

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { deleteProduct } = useProducts();
  const navigate = useNavigate();

  const handleDelete = () => {
    if (window.confirm(`Xóa sản phẩm "${product.ten}"?`)) {
      deleteProduct(product.id);
    }
  };

  return (
    <div className="card">
      <h3>{product.ten}</h3>
      <p>
        <strong>{product.danhMuc}</strong>
      </p>
      <p>Giá: {product.gia.toLocaleString()} ₫</p>
      <p>Số lượng: {product.soLuong}</p>
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <Link to={`/products/${product.id}`} className="btn small">
          Chi tiết
        </Link>
        <button
          onClick={() => navigate(`/edit/${product.id}`)}
          className="btn small"
        >
          Sửa
        </button>
        <button onClick={handleDelete} className="btn small danger">
          Xóa
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
