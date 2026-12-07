
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MainLayout({ brandName = "KELLY VISION" }) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A] font-sans flex flex-col">
      <Navbar brandName={brandName} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}