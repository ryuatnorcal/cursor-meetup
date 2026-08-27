import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Route, Routes } from "react-router-dom";
import App from "./App";
import Home from "./Home";
import TrailsPage from "./TrailsPage";
import TrailPage from "./TrailPage";
import AboutPage from "./AboutPage";
import "./index.css";
import "./App.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HashRouter>
      <Routes>
        <Route element={<App />}>
          <Route path="/" element={<Home />} />
          <Route path="/trails" element={<TrailsPage />} />
          <Route path="/trail/:id" element={<TrailPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Route>
      </Routes>
    </HashRouter>
  </StrictMode>,
);
