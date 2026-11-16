import { useState } from "react";
import Button from "../atoms/Button";
import Icon from "../atoms/Icon";
import SearchBar from "../molecules/SearchBar";
import ProductFormModal from "../organisms/ProductFormModal";
import ProductList from "../organisms/ProductList";
import ProductLayout from "../templates/ProductLayout";

function ProductPage({ products, setProducts }) {
  const [keyword, setKeyword] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(keyword.trim().toLowerCase()),
  );

  function handleAdd(data) {
    const nextId =
      products.reduce((max, product) => Math.max(max, product.id), 0) + 1;
    setProducts([...products, { id: nextId, ...data }]);
    setIsAddOpen(false);
  }

  return (
    <ProductLayout
      title="Manajemen Produk"
      subtitle="Kelola daftar produk dan harga dalam satu tempat."
      action={
        <Button onClick={() => setIsAddOpen(true)}>
          <Icon name="plus" /> Tambah Produk
        </Button>
      }
      toolbar={
        <>
          <SearchBar
            value={keyword}
            onChange={setKeyword}
            placeholder="Cari nama produk..."
          />
          <span className="product-count">{products.length} produk</span>
        </>
      }
      footer={`Menampilkan ${filteredProducts.length} dari ${products.length} produk`}
    >
      <ProductList products={filteredProducts} />

      {isAddOpen && (
        <ProductFormModal
          onSubmit={handleAdd}
          onClose={() => setIsAddOpen(false)}
        />
      )}
    </ProductLayout>
  );
}

export default ProductPage;
