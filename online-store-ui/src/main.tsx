import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
// import Container from "react-bootstrap/Container";
// import './index.css'
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css'

ReactDOM.createRoot(document.getElementById("root")!).render(
  // <div data-bs-theme="dark">
  <React.StrictMode>
    {/* <div className="bg-secondary text-white"> */}
    <div className="main-background">
      <App />
    </div>
  </React.StrictMode>
  // </div>
);
