import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import MobileContactFab from "./components/MobileContactFab";
import ScrollToHash from "./components/ScrollToHash";
import Index from "./pages/Index";
import CoursesPage from "./pages/CoursesPage";
import CourseDetailPage from "./pages/CourseDetailPage";
import PlacementsPage from "./pages/PlacementsPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import NotFound from "./pages/NotFound";

export default function App() {
  // Clean up any stale theme attribute / storage from the multi-theme era.
  // The site now uses a single Golden theme defined on :root in index.css.
  useEffect(() => {
    document.documentElement.removeAttribute("data-theme");
    localStorage.removeItem("gm-theme");
  }, []);

  return (
    <BrowserRouter>
      <ScrollToHash />
      <Toaster
        position="top-right"
        richColors
        toastOptions={{
          style: {
            background: "var(--card)",
            border: "1px solid var(--card-border)",
            color: "var(--foreground)",
          },
        }}
      />
      <div
        className="min-h-screen flex flex-col"
        style={{ background: "var(--background)", color: "var(--foreground)" }}
      >
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/courses/:slug" element={<CourseDetailPage />} />
            <Route path="/placements" element={<PlacementsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <MobileContactFab />
      </div>
    </BrowserRouter>
  );
}
