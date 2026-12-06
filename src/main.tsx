import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter, Routes, Route } from "react-router";

import App from "./components/AppContext.tsx";
import Navbar from "./components/Navbar.tsx";
import "./index.css"

import pages from "./pages/pages.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App>
        <Navbar pages={pages} />
        <Routes>
          {pages.map(page => (
            page.route === "/" ? (
              <Route key={page.route} index element={page.component} />
            ) : (
              <Route key={page.route} path={page.route} element={page.component} />
            )
          ))}
        </Routes>
      </App>
    </BrowserRouter>
  </StrictMode>,
)
