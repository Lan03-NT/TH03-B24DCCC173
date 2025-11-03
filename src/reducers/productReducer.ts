import { ProductState, ProductAction } from "../types";

export const productReducer = (
  state: ProductState,
  action: ProductAction
): ProductState => {
  switch (action.type) {
    case "SET_PRODUCTS":
      return { products: action.payload };
    case "ADD_PRODUCT":
      return { products: [action.payload, ...state.products] };
    case "UPDATE_PRODUCT":
      return {
        products: state.products.map((p) =>
          p.id === action.payload.id ? action.payload : p
        ),
      };
    case "DELETE_PRODUCT":
      return {
        products: state.products.filter((p) => p.id !== action.payload),
      };
    default:
      return state;
  }
};
