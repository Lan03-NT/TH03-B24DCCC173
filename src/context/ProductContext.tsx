import React, { createContext, useContext, useReducer, useEffect } from "react";
import { Product, ProductState, ProductAction } from "../types";
import { productReducer } from "../reducers/productReducer";
import { initialProducts } from "../data/initialProducts";

type ProductContextType = {
  state: ProductState;
  dispatch: React.Dispatch<ProductAction>;
  addProduct: (product: Omit<Product, "id">) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: number) => void;
};

const initialState: ProductState = { products: [] };

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const useProducts = () => {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error("useProducts must be used within ProductProvider");
  return ctx;
};

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(productReducer, initialState);

  // Load from localStorage or initial
  useEffect(() => {
    const raw = localStorage.getItem("products_v1");
    if (raw) {
      dispatch({ type: "SET_PRODUCTS", payload: JSON.parse(raw) });
    } else {
      dispatch({ type: "SET_PRODUCTS", payload: initialProducts });
    }
    // eslint-disable-next-line
  }, []);

  // Persist
  useEffect(() => {
    localStorage.setItem("products_v1", JSON.stringify(state.products));
  }, [state.products]);

  const addProduct = (product: Omit<Product, "id">) => {
    const newId = state.products.length
      ? Math.max(...state.products.map((p) => p.id)) + 1
      : 1;
    dispatch({ type: "ADD_PRODUCT", payload: { ...product, id: newId } });
  };

  const updateProduct = (product: Product) => {
    dispatch({ type: "UPDATE_PRODUCT", payload: product });
  };

  const deleteProduct = (id: number) => {
    dispatch({ type: "DELETE_PRODUCT", payload: id });
  };

  return (
    <ProductContext.Provider
      value={{ state, dispatch, addProduct, updateProduct, deleteProduct }}
    >
      {children}
    </ProductContext.Provider>
  );
};
