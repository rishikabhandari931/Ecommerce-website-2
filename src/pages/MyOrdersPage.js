import React from "react";
import { Link } from "react-router-dom";

function MyOrdersPage() {
  return (
    <div className="pageShell">
      <div className="pageTitle">My Orders</div>
      <div className="pageText">My Orders page (stub).</div>
      <div className="pageActions">
        <Link className="pageBackLink" to="/">
          ← Back to shop
        </Link>
      </div>
    </div>
  );
}

export default MyOrdersPage;
