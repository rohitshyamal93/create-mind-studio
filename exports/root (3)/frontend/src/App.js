import React from "react";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import StorePage from "./pages/StorePage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CheckoutPage from "./pages/CheckoutPage";
import AIAssistantPage from "./pages/AIAssistantPage";
import DashboardPage from "./pages/DashboardPage";
import QuizGeneratorPage from "./pages/QuizGeneratorPage";
import LMSLoginPage from "./pages/LMSLoginPage";
import ContactPage from "./pages/ContactPage";
import OurProgramsPage from "./pages/OurProgramsPage";
import "./App.css";

const Layout = () => (
  <div className="min-h-screen flex flex-col" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
    <Navbar />
    <main className="flex-1">
      <Outlet />
    </main>
    <Footer />
  </div>
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/store" element={<StorePage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/ai-assistant" element={<AIAssistantPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/quiz" element={<QuizGeneratorPage />} />
            <Route path="/login" element={<LMSLoginPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/programs" element={<OurProgramsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
