import React from "react";
import { Link } from "react-router-dom";

function SettingsPage() {
  return (
    <div className="pageShell">
      <div className="pageTitle">Settings</div>
      <div className="pageText">Settings page (stub).</div>
      <div className="pageActions">
        <Link className="pageBackLink" to="/">
          ← Back to shop
        </Link>
      </div>
    </div>
  );
}

export default SettingsPage;
