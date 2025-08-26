import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Login() {
  const auth = localStorage.getItem("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // ✅ Access backend URL from Vite env
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    if (auth) {
      navigate("/");
    }
  }, [auth, navigate]);

  const handleSubmit = async () => {
    try {
      let result = await fetch(`${backendUrl}/login`, {
        method: "POST",
        body: JSON.stringify({ email, password }),
        headers: { "Content-Type": "application/json" },
      });

      result = await result.json();
      console.warn(result);

      if (result.name) {
        localStorage.setItem("user", JSON.stringify(result));
        toast.success("Logged in successfully!");
        navigate("/");
      } else {
        toast.error("Please! Enter Correct Details");
      }
    } catch (err) {
      console.error("Login error:", err);
      toast.error("Something went wrong. Try again!");
    }
  };

  return (
    <div>
      <h2>Welcome back,</h2>
      <input
        className="inputBox"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        type="text"
        placeholder="Enter Email"
      />
      <br />
      <br />
      <input
        className="inputBox"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        type="password"
        placeholder="Enter Password"
      />
      <br />
      <br />
      <button onClick={handleSubmit} className="button" type="submit">
        Login
      </button>
      <br />
      <br />
    </div>
  );
}

export default Login;
