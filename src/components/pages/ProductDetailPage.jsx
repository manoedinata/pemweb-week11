import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import Button from "../atoms/Button";
import DeleteProductModal from "../organisms/DeleteProductModal";
import ProductFormModal from "../organisms/ProductFormModal";
import ProductLayout from "../templates/ProductLayout";
import { formatPrice } from "../../utils/formatPrice";
import NotFoundPage from "./NotFoundPage";
import "./ProductDetailPage.css";

function ProductDetailPage({ products, setProducts }) {
  const { id } = useParams();
  const navigate = useNavigate();
  // modal: null (tertutup) | 'edit' | 'delete'
  const [modal, setModal] = useState(null);
  const product = products.find((item) => String(item.id) === id);

  // ID tidak valid atau produk sudah dihapus: tampilkan halaman 404
  if (!product) {
    return (
      <NotFoundPage message={`Produk dengan ID "${id}" tidak ditemukan.`} />
    );
  }

  function handleEdit(data) {
    setProducts(
      products.map((item) =>
        item.id === product.id ? { ...item, ...data } : item,
      ),
    );
    setModal(null);
  }

  function handleDelete() {
    // Pindah ke daftar produk dulu agar halaman ini tidak berubah jadi 404 setelah produk dihapus
    navigate("/products", { replace: true });
    setProducts(products.filter((item) => item.id !== product.id));
  }

  return (
    <ProductLayout
      title="Detail Produk"
      subtitle="Informasi lengkap produk yang dipilih."
      action={
        <Link to="/products" className="btn btn-outline">
          &larr; Kembali ke Daftar
        </Link>
      }
    >
      <article className="product-detail">
        <span className="product-detail-id">ID: {product.id}</span>
        <h2 className="product-detail-name">{product.name}</h2>
        <dl className="product-detail-info">
          <div>
            <dt>Harga</dt>
            <dd className="product-detail-price">
              {formatPrice(product.price)}
            </dd>
          </div>
        </dl>
        <div className="product-detail-actions">
          <Button variant="outline" onClick={() => setModal("edit")}>
            Edit
          </Button>
          <Button variant="danger-outline" onClick={() => setModal("delete")}>
            Hapus
          </Button>
        </div>
      </article>

      {modal === "edit" && (
        <ProductFormModal
          product={product}
          onSubmit={handleEdit}
          onClose={() => setModal(null)}
        />
      )}
      {modal === "delete" && (
        <DeleteProductModal
          product={product}
          onConfirm={handleDelete}
          onClose={() => setModal(null)}
        />
      )}
    </ProductLayout>
  );
}

export default ProductDetailPage;
