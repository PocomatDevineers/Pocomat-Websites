import React, { Suspense } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles/reference.css";
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Suspense
        fallback={<div className="pc-admin-loading">Loading admin…</div>}
      >
        <App />
      </Suspense>
    </BrowserRouter>
  </React.StrictMode>,
);
