import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { useProducts } from "../context/ProductContext";
import { Product } from "../types";

const EditProduct: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { state, updateProduct } = useProducts();
  const navigate = useNavigate();

  const product = state.products.find((p) => p.id === Number(id));
  if (!product) return <p>Sản phẩm không tồn tại</p>;

  const handleSubmit = (data: Product | Omit<Product, "id">) => {
    // ensure id preserved
    const updated = { ...(data as Product), id: product.id };
    updateProduct(updated);
    navigate("/");
  };

  return (
    <div>
      <h2>Chỉnh sửa sản phẩm</h2>
      <ProductForm
        initial={product}
        onSubmit={handleSubmit}
        submitLabel="Cập nhật"
      />
    </div>
  );
};

export default EditProduct;
