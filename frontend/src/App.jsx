import { ToastContainer } from 'react-toastify';
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Route, Routes, useLocation } from "react-router";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { phoneLink } from "./data/siteData.js";
import Seo from './Seo.jsx';
import Footer from "./components/layout/Footer.jsx";
import Header from "./components/layout/Header.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import GalleryPage from "./pages/GalleryPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import ServicesPage from "./pages/ServicesPage.jsx";
import { Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const location = useLocation();
  const pageRef = useRef(null);
  const [showWhatsApp, setShowWhatsApp] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setShowWhatsApp(window.scrollY >= 60);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        ".page-enter",
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "all",
        },
      );

      gsap.utils.toArray(".reveal").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.3,
            ease: "power2.out",
            clearProps: "all",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray(".count-up").forEach((element) => {
        const counter = { value: 0 };
        gsap.to(counter, {
          value: Number(element.dataset.count),
          duration: 1.35,
          ease: "power1.out",
          onUpdate: () => {
            element.textContent = `${Math.round(counter.value)}${element.dataset.suffix || ""}`;
          },
          scrollTrigger: {
            trigger: element,
            start: "top 90%",
            once: true,
          },
        });
      });
    }, pageRef);

    return () => context.revert();
  }, [location.pathname]);

  return (
    <div ref={pageRef} className="min-h-screen bg-[#fffaf5] text-[#211c19]">
      <Seo path={location.pathname.toLowerCase().replace(/\/+$/, '') || '/'} />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<main className="py-40 text-center"><h1 className="text-3xl font-bold">Page not found</h1><a href="/" className="underline">Return home</a></main>} />
      </Routes>
      <Footer />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
      />
      <a
        href={`https://wa.me/${phoneLink.replace(/\D/g, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Day Night Elder Care on WhatsApp"
        title="Chat on WhatsApp"
        className={`fixed bottom-7 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#128c50] text-white shadow-lg ring-2 ring-white hover:bg-green-800 `}
      >
        <svg viewBox="0 0 24 24" width="27" height="27" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M12 1a11 11 0 1 1-5.4 20.58L.8 23.2l1.6-5.76A11 11 0 0 1 12 1Zm0 2a9 9 0 1 1-4.71 16.67l-.38-.23-3.24.9.9-3.2-.24-.4A9 9 0 0 1 12 3Z" />
          <path d="M8.4 6.7c-.4 0-.7.1-1 .5-.4.4-1.2 1.2-1.2 2.7 0 1.6 1.2 3.1 1.4 3.4.2.2 2.2 3.5 5.6 4.7 2.8 1 3.4.5 4.1 0 .6-.4 1.2-1.4 1.2-2.1 0-.3-.1-.4-.4-.6l-2.8-1.3c-.3-.1-.5-.1-.7.2l-1.1 1.3c-.2.2-.4.2-.7.1a9 9 0 0 1-4-3.6c-.2-.3 0-.5.2-.7l.8-1c.1-.2.1-.4 0-.7l-1-2.5c-.1-.3-.2-.4-.4-.4Z" />
        </svg>
      </a>

      <a href="tel:+91 9935963221" className="fixed bottom-23 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#ee6924] text-white shadow-lg ring-2 ring-white motion-safe:transition-[opacity,translate,background-color] duration-200 hover:bg-[#c95731] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c95731]">
        <Phone />
      </a>
    </div>
  );
}

export default App;
