import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Header from "./components/Header";
import WhatsAppButton from "./components/whatsapp";
import PrivacyPolicy from "./pages/Privacy-policy";
import ReturnPolicy from "./pages/Return_policy";
import ShippingPolicy from "./pages/Shiping_policy";
import TermsAndConditions from "./pages/Terms&Condition";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop"; 
import Blog from "./pages/Blog";
import BlogDetails from "./pages/BlogDetails";
import AboutUs from "./pages/AboutUs";
import FAQSection from "./pages/FAQSection";
import ContactForm from "./pages/Contact";

export default function App() {
  return (
    <>
      {/* Header */}
      <Header />

      {/* ✅ Scrolls to top whenever route changes */}
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/return-policy" element={<ReturnPolicy />} />
        <Route path="/shiping-policy" element={<ShippingPolicy />} />
        <Route path="/terms-condition" element={<TermsAndConditions />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/faq" element={<FAQSection />} />
        <Route path="/contact" element={<ContactForm />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
      </Routes>
      <WhatsAppButton />
      {/* Footer */}
      <Footer />
    </>
  );
}
