
import {  Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import StorePage from "./pages/store";
import AboutPage from "./pages/about";
import ContactPage from "./pages/contact";
import BuyPage from "./pages/buy";

export default function App() {
  return (
      <Routes>
      <Route element={<MainLayout brandName="KELLY VISION" />}>
        <Route path="/" element={<HomePage />} />
          <Route path="/buy" element={<BuyPage />} />
          <Route path="/store" element={<StorePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    
  );
}