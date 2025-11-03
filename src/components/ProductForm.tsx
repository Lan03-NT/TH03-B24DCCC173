import React, { useState } from "react";
import { Category, Product } from "../types";

type Props = {
  initial?: Partial<Product>;
  onSubmit: (data: Omit<Product, "id"> | Product) => void;
  submitLabel?: string;
};

const categories: (Category | "")[] = [
  "",
  "Điện tử",
  "Quần áo",
  "Đồ ăn",
  "Sách",
  "Khác",
];

const ProductForm: React.FC<Props> = ({
  initial = {},
  onSubmit,
  submitLabel = "Lưu",
}) => {
  const [ten, setTen] = useState(initial.ten ?? "");
  const [danhMuc, setDanhMuc] = useState<Category | "">(initial.danhMuc ?? "");
  const [gia, setGia] = useState<number | "">(initial.gia ?? "");
  const [soLuong, setSoLuong] = useState<number | "">(initial.soLuong ?? "");
  const [moTa, setMoTa] = useState(initial.moTa ?? "");

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!ten || ten.trim().length < 3)
      e.ten = "Tên sản phẩm bắt buộc, tối thiểu 3 ký tự";
    if (gia === "" || Number.isNaN(Number(gia)) || Number(gia) <= 0)
      e.gia = "Giá phải là số dương";
    if (
      soLuong === "" ||
      !Number.isInteger(Number(soLuong)) ||
      Number(soLuong) < 0
    )
      e.soLuong = "Số lượng là số nguyên không âm";
    if (!danhMuc) e.danhMuc = "Phải chọn danh mục";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const payload = {
      ten: ten.trim(),
      danhMuc: danhMuc as Category,
      gia: Number(gia),
      soLuong: Number(soLuong),
      moTa: moTa.trim(),
    };
    // if initial has id -> update (caller will handle)
    if ((initial as Product).id) {
      onSubmit({
        ...(payload as Omit<Product, "id">),
        id: (initial as Product).id,
      });
    } else {
      onSubmit(payload as Omit<Product, "id">);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <label>
        Tên sản phẩm
        <input value={ten} onChange={(e) => setTen(e.target.value)} />
        {errors.ten && <div className="error">{errors.ten}</div>}
      </label>

      <label>
        Danh mục
        <select
          value={danhMuc}
          onChange={(e) => setDanhMuc(e.target.value as Category)}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c === "" ? "Chọn danh mục" : c}
            </option>
          ))}
        </select>
        {errors.danhMuc && <div className="error">{errors.danhMuc}</div>}
      </label>

      <label>
        Giá
        <input
          type="number"
          value={gia === "" ? "" : gia}
          onChange={(e) =>
            setGia(e.target.value === "" ? "" : Number(e.target.value))
          }
        />
        {errors.gia && <div className="error">{errors.gia}</div>}
      </label>

      <label>
        Số lượng
        <input
          type="number"
          value={soLuong === "" ? "" : soLuong}
          onChange={(e) =>
            setSoLuong(e.target.value === "" ? "" : Number(e.target.value))
          }
        />
        {errors.soLuong && <div className="error">{errors.soLuong}</div>}
      </label>

      <label>
        Mô tả
        <textarea value={moTa} onChange={(e) => setMoTa(e.target.value)} />
      </label>

      <div style={{ display: "flex", gap: 8 }}>
        <button type="submit" className="btn">
          {submitLabel}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
