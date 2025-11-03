import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProducts } from "../context/ProductContext";

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { state } = useProducts();
  const navigate = useNavigate();

  const product = state.products.find((p) => p.id === Number(id));
  if (!product) return <p>Sản phẩm không tồn tại</p>;

  return (
    <div>
      <button onClick={() => navigate(-1)} className="btn">
        Quay lại
      </button>
      <h2>{product.ten}</h2>
      <p>
        <strong>Danh mục:</strong> {product.danhMuc}
      </p>
      <p>
        <strong>Giá:</strong> {product.gia.toLocaleString()} ₫
      </p>
      <p>
        <strong>Số lượng:</strong> {product.soLuong}
      </p>
      <p>
        <strong>Mô tả:</strong> {product.moTa}
      </p>
    </div>
  );
};

export default ProductDetail;
