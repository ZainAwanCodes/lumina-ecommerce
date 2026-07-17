import { useNavigate, useLocation } from "react-router-dom";
import type { Product } from "../types/product";

export function useOpenProduct() {
  const navigate = useNavigate();
  const location = useLocation();

  return (product: Product) => {
    navigate(`/product/${product.slug}`, {
      state: { backgroundLocation: location },
    });
  };
}

export function useCloseProduct() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { backgroundLocation?: Location } | undefined;

  return () => {
    if (state?.backgroundLocation && window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/shop");
    }
  };
}
