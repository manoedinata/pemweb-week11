import { Link } from "react-router";
import { formatPrice } from "../../utils/formatPrice";
import "./ProductCard.css";

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <span className="product-id">ID: {product.id}</span>
      <h2 className="product-name">
        <Link to={`/products/${product.id}`}>{product.name}</Link>
      </h2>
      <p className="product-price">{formatPrice(product.price)}</p>
      <div className="product-actions">
        <Link to={`/products/${product.id}`} className="btn btn-primary">
          Lihat Detail
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;
