import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { isLoggedIn, login as loginUser } from "../services/authStore";

function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const res = loginUser(username, password);
    if (!res.ok) {
      setError(res.error ?? "Login failed.");
      return;
    }
    navigate("/cart", { replace: true });
  }

  if (isLoggedIn()) {
    navigate("/cart", { replace: true });
    return null;
  }

  return (
    <div className="pageShell">
      <div className="pageTitle">Login</div>
      <div className="pageText">Enter your username and password.</div>

      <form onSubmit={handleSubmit} className="pageActions" style={{ flexDirection: "column", alignItems: "stretch" }}>
        <label style={{ fontWeight: 900, fontSize: 14 }}>
          Username
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="e.g. rishm"
            className="searchInput"
            style={{ marginTop: 6, width: "100%" }}
          />
        </label>

        <label style={{ fontWeight: 900, fontSize: 14 }}>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="searchInput"
            style={{ marginTop: 6, width: "100%" }}
          />
        </label>

        {error ? (
          <div style={{ border: "3px solid #000", padding: 12, background: "#fff", fontWeight: 900 }}>
            {error}
          </div>
        ) : null}

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button className="buyBtn" type="submit" style={{ minWidth: 140 }}>
            Login
          </button>
          <Link className="pageBackLink" to="/">
            ← Back to shop
          </Link>
        </div>
      </form>
    </div>
  );
}

export default LoginPage;
