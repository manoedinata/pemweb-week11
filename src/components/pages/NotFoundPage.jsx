import { Link } from "react-router";
import "../atoms/Button.css";
import "./NotFoundPage.css";

function NotFoundPage({
  message = "Halaman yang Anda cari tidak ada atau sudah dipindahkan.",
}) {
  return (
    <main className="not-found">
      <p className="not-found-code">
        404
        <br />
        HIHUU
      </p>
      <h1 className="not-found-title">Halaman Tidak Ditemukan</h1>
      <p className="not-found-message">{message}</p>
      <Link to="/products" className="btn btn-primary">
        Kembali ke Beranda
      </Link>
    </main>
  );
}

export default NotFoundPage;
