import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../services/authStore";
import { clearCart } from "../services/cartStore";

function LogoutPage() {
  const navigate = useNavigate();

  useEffect(() => {
    logout();
    clearCart();
    navigate("/", { replace: true });
  }, [navigate]);

  return (
    <div className="pageShell">
      <div className="pageTitle">Logout</div>
      <div className="pageText">Logging out…</div>
      <div className="pageActions">
        <Link className="pageBackLink" to="/">
          ← Back to shop
        </Link>
      </div>
    </div>
  );
}

export default LogoutPage;
