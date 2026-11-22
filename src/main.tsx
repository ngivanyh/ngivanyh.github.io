import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter, Routes, Route } from "react-router";
import App from "./pages/Homepage.tsx"
import Navbar from "./components/Navbar.tsx";
import "./index.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route index element={<App />} />
        <Route path="/programs" element={<App />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
