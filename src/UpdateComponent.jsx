import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function UpdateComponent() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [company, setCompany] = useState("");
  const params = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    getProductDetails();
  }, []);

  const getProductDetails = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/product/${params.id}`
      );

      if (!response.ok) {
        toast.error("Failed to fetch product details!");
        return;
      }

      const result = await response.json();
      setName(result.name || "");
      setPrice(result.price || "");
      setCategory(result.category || "");
      setCompany(result.company || "");
    } catch (err) {
      console.error("Error fetching product:", err);
      toast.error("Something went wrong while fetching product!");
    }
  };

  const updateProduct = async () => {
    if (!name || !price || !category || !company) {
      toast.error("All fields are required!");
      return;
    }

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/product/${params.id}`,
        {
          method: "PUT",
          body: JSON.stringify({ name, price, category, company }),
          headers: { "Content-Type": "application/json" },
        }
      );

      if (!response.ok) {
        toast.error("Failed to update product!");
        return;
      }

      await response.json();
      toast.success("Product updated successfully!");
      navigate("/");
    } catch (err) {
      console.error("Error updating product:", err);
      toast.error("Something went wrong while updating!");
    }
  };

  return (
    <div>
      <h2>Update Product</h2>

      <div className="input-wrapper">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="inputBox"
          placeholder="Enter Product name"
        />
      </div>
      <br />

      <div className="input-wrapper">
        <input
          type="text"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="inputBox"
          placeholder="Enter Price"
        />
      </div>
      <br />

      <div className="input-wrapper">
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="inputBox"
          placeholder="Enter Category"
        />
      </div>
      <br />

      <div className="input-wrapper">
        <input
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="inputBox"
          placeholder="Enter Company"
        />
      </div>
      <br />

      <button onClick={updateProduct} className="update-btn">
        Update
      </button>
    </div>
  );
}

export default UpdateComponent;
