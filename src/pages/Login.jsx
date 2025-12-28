import { useState } from "react";

export default function Login({ setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const userEmail = email.trim().toLowerCase();
    const userPassword = password.trim();

    // ✅ Demo credentials
    if (
      userEmail === "user@localcart.com" &&
      userPassword === "123456"
    ) {
      setError("");
      setPage("home"); // 👉 go to home
    } else {
      setError("Invalid Email or Password ❌");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <h2>🛒 LocalCart Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit">Login</button>

        <p style={{ fontSize: "13px", marginTop: "10px", color: "#555" }}>
          Demo Login <br />
          Email: <b>user@localcart.com</b> <br />
          Password: <b>123456</b>
        </p>
      </form>
    </div>
  );
}
