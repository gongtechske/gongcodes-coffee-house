
import { useState } from "react";

function ProductForm({ onAddProduct }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    origin: "",
    price: "",
    location: "",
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
      await onAddProduct({
        ...formData,
        price: Number(formData.price),
      });

      setFormData({
        name: "",
        description: "",
        origin: "",
        price: "",
        location: "",
      });

      setMessage("Coffee product added successfully!");
    } catch {
      setMessage("Could not add the product. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">Coffee Name</label>
        <input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g. Kenyan AA"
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
          placeholder="Describe the coffee..."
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
          placeholder="e.g. Kenya"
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
          placeholder="e.g. 15.00"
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
        {submitting ? "Adding..." : "Add Coffee"}
      </button>

      {message && <p className="form-message" role="status">{message}</p>}
    </form>
  );
}

export default ProductForm;
