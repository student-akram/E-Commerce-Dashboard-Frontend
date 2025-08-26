import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { toast } from "react-toastify";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/products`);
      if (!response.ok) throw new Error("Failed to fetch products");

      const result = await response.json();
      setProducts(result);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load products!");
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/product/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Delete request failed");

      await response.json();
      toast.success("Record deleted!");
      getProducts();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete product!");
    }
  };

  const searchHandle = async (event) => {
    let key = event.target.value;
    if (key) {
      try {
        const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/search/${key}`);
        if (!response.ok) throw new Error("Search request failed");

        const result = await response.json();
        if (result.length > 0) {
          setProducts(result);
        } else {
          setProducts([]);
          toast.info("No matching products found!");
        }
      } catch (err) {
        console.error(err);
        toast.error("Failed to search products!");
      }
    } else {
      getProducts();
    }
  };

  return (
    <div>
      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 Search Product..."
          className="search-box"
          onChange={searchHandle}
        />
      </div>

      {loading ? (
        <div>
          <Skeleton count={1} height={40} style={{ marginBottom: "10px" }} />
          <Skeleton count={4} height={30} style={{ marginBottom: "8px" }} />
        </div>
      ) : (
        <table className="product-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Name</th>
              <th>Price</th>
              <th>Category</th>
              <th>Company</th>
              <th>Operation</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((item, index) => (
                <tr key={item._id}>
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.price}</td>
                  <td>{item.category}</td>
                  <td>{item.company}</td>
                  <td>
                    <button
                      style={{ marginRight: "8px" }}
                      onClick={() => deleteProduct(item._id)}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                    <Link className="update-btn" to={`/update/${item._id}`}>
                      Update
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: "center", padding: "10px" }}>
                  No products available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ProductList;
