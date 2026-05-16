import React from "react";
import { Link } from "react-router-dom";

function MyOffersPage() {
  return (
    <div className="pageShell">
      <div className="pageTitle">My Offers</div>
      <div className="pageText">My Offers page (stub).</div>
      <div className="pageActions">
        <Link className="pageBackLink" to="/">
          ← Back to shop
        </Link>
      </div>
    </div>
  );
}

export default MyOffersPage;
