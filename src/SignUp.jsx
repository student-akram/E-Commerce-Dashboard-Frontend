import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function SignUp() {
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const auth = localStorage.getItem("user");
        if (auth) {
            navigate("/");
        }
    }, [navigate]);

    const submitValues = async () => {
        try {
            const backendUrl = import.meta.env.VITE_BACKEND_URL;

            const response = await fetch(`${backendUrl}/signup`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, password, email }),
            });

            let result;
            try {
                result = await response.json();
            } catch (err) {
                throw new Error("Server returned invalid JSON");
            }

            if (response.ok && result) {
                localStorage.setItem("user", JSON.stringify(result));
                toast.success("Account created successfully!");
                navigate("/");
            } else {
                toast.error(result?.error || "Failed to create account");
            }
        } catch (error) {
            console.error("Signup error:", error.message);
            toast.error("Server error, please try again later.");
        }
    };

    return (
        <div>
            <h1>Create an account</h1>
            <input
                className="inputBox"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter Username"
            />
            <br /><br />
            <input
                className="inputBox"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter Password"
            />
            <br /><br />
            <input
                className="inputBox"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter Email"
            />
            <br /><br />
            <button onClick={submitValues} className="button" type="submit">
                Submit
            </button>
            <br /><br />
        </div>
    );
}

export default SignUp;
