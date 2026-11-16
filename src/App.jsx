import { useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import NotFoundPage from "./components/pages/NotFoundPage";
import ProductDetailPage from "./components/pages/ProductDetailPage";
import ProductPage from "./components/pages/ProductPage";
import { initialProducts } from "./data/products";

function App() {
  // State produk disimpan di App agar bisa dipakai bersama oleh halaman daftar dan detail
  const [products, setProducts] = useState(initialProducts);

  return (
    <BrowserRouter>
      <Routes>
        {/* halaman di "/" akan diarahkan ke "/products" */}
        <Route path="/" element={<Navigate to="/products" replace />} />
        <Route
          path="/products"
          element={
            <ProductPage products={products} setProducts={setProducts} />
          }
        />
        <Route
          path="/products/:id"
          element={
            <ProductDetailPage products={products} setProducts={setProducts} />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
