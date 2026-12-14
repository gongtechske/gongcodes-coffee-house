
import { useCallback, useEffect, useState } from "react";

const API_URL = "http://localhost:6001/coffee";

function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // READ: Fetch all coffee products
  const fetchProducts = useCallback(async () => {
    try {
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch coffee products.");
      }

      const data = await response.json();
      setProducts(data);

      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch products when the hook first loads
  useEffect(() => {
    let ignore = false;

    async function loadProducts() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch coffee products.");
        }

        const data = await response.json();

        if (!ignore) {
          setProducts(data);
          setError("");
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      ignore = true;
    };
  }, []);

  // CREATE: Add a new coffee product
  const addProduct = async (newProduct) => {
    try {
      setError("");

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      });

      if (!response.ok) {
        throw new Error("Failed to add coffee product.");
      }

      const savedProduct = await response.json();

      setProducts((previousProducts) => [
        ...previousProducts,
        savedProduct,
      ]);

      return savedProduct;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // UPDATE: Edit an existing coffee product
  const updateProduct = async (id, updatedData) => {
    try {
      setError("");

      const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedData),
      });

      if (!response.ok) {
        throw new Error("Failed to update coffee product.");
      }

      const savedProduct = await response.json();

      setProducts((previousProducts) =>
        previousProducts.map((product) =>
          product.id === id ? savedProduct : product
        )
      );

      return savedProduct;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // DELETE: Remove a coffee product
  const deleteProduct = async (id) => {
    try {
      setError("");

      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete coffee product.");
      }

      setProducts((previousProducts) =>
        previousProducts.filter((product) => product.id !== id)
      );
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return {
    products,
    loading,
    error,
    fetchProducts,
    addProduct,
    updateProduct,
    deleteProduct,
  };
}

export default useProducts;
