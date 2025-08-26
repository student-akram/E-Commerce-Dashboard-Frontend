import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [company, setCompany] = useState("");
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const addProduct = async () => {
    if (!name || !price || !category || !company) {
      setError(true);
      toast.error("Please fill all fields!");
      return;
    }

    try {
      const user = localStorage.getItem("user");
      if (!user) {
        toast.error("You must be logged in to add products");
        return;
      }

      const userId = JSON.parse(user)._id;
      const backendUrl = import.meta.env.VITE_BACKEND_URL;

      const response = await fetch(`${backendUrl}/add-product`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, price, category, company, userId }),
      });

      let data;
      try {
        data = await response.json();
      } catch (err) {
        throw new Error("Invalid server response");
      }

      if (response.ok) {
        toast.success("Product added successfully!");
        navigate("/");
      } else {
        toast.error(data?.error || "Failed to add product");
      }
    } catch (error) {
      console.error("Add product error:", error.message);
      toast.error("Server error, please try again later.");
    }
  };

  return (
    <div>
      <h2>Register a New Product</h2>

      <div className="input-wrapper">
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className={`inputBox ${error && !name ? "invalid-input" : ""}`}
          placeholder="Enter Product name"
        />
        {error && !name && (
          <span className="error-message">Enter Valid name!</span>
        )}
      </div>
      <br />

      <div className="input-wrapper">
        <input
          type="text"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
          className={`inputBox ${error && !price ? "invalid-input" : ""}`}
          placeholder="Enter Price"
        />
        {error && !price && (
          <span className="error-message">Enter Price!</span>
        )}
      </div>
      <br />

      <div className="input-wrapper">
        <input
          type="text"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className={`inputBox ${error && !category ? "invalid-input" : ""}`}
          placeholder="Enter Category"
        />
        {error && !category && (
          <span className="error-message">Enter Category!</span>
        )}
      </div>
      <br />

      <div className="input-wrapper">
        <input
          type="text"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
          className={`inputBox ${error && !company ? "invalid-input" : ""}`}
          placeholder="Enter Company"
        />
        {error && !company && (
          <span className="error-message">Enter Company!</span>
        )}
      </div>
      <br />

      <button onClick={addProduct} className="button">
        Add Product
      </button>
    </div>
  );
}

export default AddProduct;
