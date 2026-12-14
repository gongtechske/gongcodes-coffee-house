
import useProducts from "../hooks/useProducts";

function Shop() {
  const { products, loading, error } = useProducts();

  if (loading) {
    return (
      <section className="page-container">
        <h1>Our Coffee Collection</h1>
        <p>Loading coffee products...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="page-container">
        <h1>Our Coffee Collection</h1>
        <p role="alert">Error: {error}</p>
      </section>
    );
  }

  return (
    <section className="page-container">
      <h1>Our Coffee Collection</h1>
      <p>Discover your next favourite cup.</p>

      <div className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <p><strong>Origin:</strong> {product.origin}</p>
            <p><strong>Location:</strong> {product.location}</p>
            <p className="product-price">
              ${Number(product.price).toFixed(2)}
            </p>
          </article>
        ))}
      </div>

      {products.length === 0 && (
        <p>No coffee products are available yet.</p>
      )}
    </section>
  );
}

export default Shop;
