import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "./Nav";
import SignUp from "./SignUp";
import PrivateComponent from "./PrivateComponent";
import Login from "./Login";
import AddProduct from "./AddProduct";
import ProductList from "./ProductList";
import UpdateComponent from "./UpdateComponent";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    
      <div className="app">
        <Nav />
        <div className="content-container">
          <Routes>
            <Route element={<PrivateComponent />}>
              <Route path="/" element={<ProductList />} />
              <Route path="/add" element={<AddProduct />} />
              <Route path="/update/:id" element={<UpdateComponent />} />
              <Route path="/logout" element={<h1>Logout</h1>} />
            </Route>
            <Route path="/signup" element={<SignUp />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </div>
        <ToastContainer position="top-right" />
      </div>
    
  );
}

export default App;
