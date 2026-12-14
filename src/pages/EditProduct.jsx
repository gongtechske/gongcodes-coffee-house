
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import useProducts from "../hooks/useProducts";

function EditProductForm({ product, onUpdate }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: product.name,
    description: product.description,
    origin: product.origin,
    price: product.price,
    location: product.location,
  });

  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setSubmitting(true);

    try {
      await onUpdate(product.id, {
        ...formData,
        price: Number(formData.price),
      });

      navigate("/admin");
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <form className="product-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Coffee Name</label>
          <input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="origin">Origin</label>
          <input
            id="origin"
            name="origin"
            value={formData.origin}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="price">Price ($)</label>
          <input
            id="price"
            name="price"
            type="number"
            min="0.01"
            step="0.01"
            value={formData.price}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Store Location</label>
          <select
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
          >
            <option value="">Select a location</option>
            <option value="Location 1">Location 1</option>
            <option value="Location 2">Location 2</option>
            <option value="Location 3">Location 3</option>
            <option value="Location 4">Location 4</option>
          </select>
        </div>

        <button type="submit" disabled={submitting}>
          {submitting ? "Saving..." : "Save Changes"}
        </button>

        {message && (
          <p className="form-message" role="alert">
            {message}
          </p>
        )}
      </form>

      <Link to="/admin" className="primary-button">
        Cancel
      </Link>
    </>
  );
}

function EditProduct() {
  const { id } = useParams();
  const { products, loading, error, updateProduct } = useProducts();

  if (loading) {
    return (
      <section className="page-container">
        <p>Loading coffee product...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="page-container">
        <h1>Unable to Load Product</h1>
        <p role="alert">{error}</p>
        <Link to="/admin" className="primary-button">
          Back to Admin Portal
        </Link>
      </section>
    );
  }

  const product = products.find(
    (item) => String(item.id) === id
  );

  if (!product) {
    return (
      <section className="page-container">
        <h1>Product Not Found</h1>
        <p>We could not find that coffee product.</p>

        <Link to="/admin" className="primary-button">
          Back to Admin Portal
        </Link>
      </section>
    );
  }

  return (
    <section className="page-container">
      <h1>Edit Coffee Product</h1>
      <p>Update the details of your coffee product.</p>

      <EditProductForm
        key={product.id}
        product={product}
        onUpdate={updateProduct}
      />
    </section>
  );
}

export default EditProduct;
