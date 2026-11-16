import ProductCard from "./ProductCard";
import "./ProductList.css";

function ProductList({ products }) {
  if (products.length === 0) {
    return <p className="product-empty">Produk tidak ditemukan.</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;
