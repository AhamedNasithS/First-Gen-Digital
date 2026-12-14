import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from './pages/Home/Home';
import { ToastContainer } from 'react-toastify'
import Company from './pages/Company/Company';
import Services from './pages/Services/Services';
import WebsiteDevelopment from './pages/Services/pages/WebsiteDevelopment/WebsiteDevelopment';
import EcommerceDevelopment from './pages/Services/pages/EcommerceDevelopment';
import WebApplications from './pages/Services/pages/WebApplications';
import Automation from './pages/Services/pages/Automation';
import DigitalMarketing from './pages/Services/pages/DigitalMarketing';
import Maintenance from './pages/Services/pages/Maintenance';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';
import TermsConditions from './pages/LegalPages/TermsConditions';
import PrivacyPolicy from './pages/LegalPages/PrivacyPolicy';
import RefundPolicy from "./pages/LegalPages/RefundPolicy";
import CookieConsent from "./components/common/CookieConsent";
import { initializeAnalyticsConsent } from "./utils/analytics";
import ServiceDeliveryPolicy from './pages/LegalPages/ServiceDeliveryPolicy';
import CookiePolicy from './pages/LegalPages/CookiePolicy';
import NotFound from './pages/NotFound';

export default function App() {
  const [location, setLocation] = useState({ country: "IN" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(window.location.hostname === "localhost"
      ? "https://www.firstgendigital.in//api/location"
      : "/api/location")
      .then(res => res.json())
      .then(data => {
        setLocation(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    const cleanup = initializeAnalyticsConsent();

    return cleanup;
  }, []);

  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home country={location.country} loading={loading} />} />
        <Route path='/company' element={<Company />} />
        <Route path='/services' element={<Services />} />
        <Route path='/services/website-development' element={<WebsiteDevelopment />} />
        <Route path="/services/ecommerce-development" element={<EcommerceDevelopment />} />
        <Route path="/services/web-applications" element={<WebApplications />} />
        <Route path="/services/automation" element={<Automation />} />
        <Route path="/services/digital-marketing" element={<DigitalMarketing />} />
        <Route path="/services/maintenance" element={<Maintenance />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms-and-conditions" element={<TermsConditions />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/service-delivery-policy" element={<ServiceDeliveryPolicy />} />
        <Route path="/cookie-policy" element={<CookiePolicy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <ToastContainer />
      <CookieConsent />
    </Router>
  )
}
