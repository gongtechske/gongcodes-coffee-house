
import { Link } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import useProducts from "../hooks/useProducts";

function Admin() {
  const {
    products,
    loading,
    error,
    addProduct,
    deleteProduct,
  } = useProducts();

  async function handleDelete(id, name) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${name}?`
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteProduct(id);
    } catch (err) {
      window.alert(err.message);
    }
  }

  return (
    <section className="page-container">
      <h1>GongCodes Admin Portal</h1>

      <p>Manage your coffee collection.</p>

      <div className="admin-layout">
        <div>
          <h2>Add a New Coffee Product</h2>

          <ProductForm onAddProduct={addProduct} />
        </div>

        <div>
          <h2>Current Products</h2>

          {loading && <p>Loading products...</p>}

          {error && <p role="alert">{error}</p>}

          {!loading && !error && (
            <p>
              You currently have {products.length} coffee products.
            </p>
          )}

          <div className="admin-product-list">
            {products.map((product) => (
              <article
                className="admin-product-card"
                key={product.id}
              >
                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <p>
                  <strong>Origin:</strong> {product.origin}
                </p>

                <p>
                  <strong>Location:</strong> {product.location}
                </p>

                <p>
                  <strong>Price:</strong> $
                  {Number(product.price).toFixed(2)}
                </p>

                <div className="admin-product-actions">
                  <Link
                    to={`/admin/edit/${product.id}`}
                    className="primary-button"
                  >
                    Edit
                  </Link>

                  <button
                    type="button"
                    className="delete-button"
                    onClick={() =>
                      handleDelete(product.id, product.name)
                    }
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>

          {!loading && products.length === 0 && (
            <p>No coffee products available.</p>
          )}
        </div>
      </div>
    </section>
  );
}

export default Admin;
