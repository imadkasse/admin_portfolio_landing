import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/Home";
import { PricingPage } from "./pages/Pricing";
import { FeaturesPage } from "./pages/Features";
import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Version 1 - Modern Minimal */}
        {/* <Route
          path="/1"
          element={
            <div className="min-h-screen flex flex-col bg-white">
              <Navbar version="1" />
              <main className="flex-grow">
                <HomePage version="1" />
              </main>
              <Footer version="1" />
            </div>
          }
        />
        <Route
          path="/1/pricing"
          element={
            <div className="min-h-screen flex flex-col bg-white">
              <Navbar version="1" />
              <main className="flex-grow">
                <PricingPage version="1" />
              </main>
              <Footer version="1" />
            </div>
          }
        />
        <Route
          path="/1/features"
          element={
            <div className="min-h-screen flex flex-col bg-white">
              <Navbar version="1" />
              <main className="flex-grow">
                <FeaturesPage version="1" />
              </main>
              <Footer version="1" />
            </div>
          }
        /> */}

        {/* Version 2 - Dark Premium with Violet/Cyan */}
        <Route
          path="/"
          element={
            <div className="min-h-screen flex flex-col bg-[#020617]">
              <Navbar version="2" />
              <main className="flex-grow">
                <HomePage version="2" />
              </main>
              <Footer version="2" />
            </div>
          }
        />
        <Route
          path="/pricing"
          element={
            <div className="min-h-screen flex flex-col bg-[#020617]">
              <Navbar version="2" />
              <main className="flex-grow">
                <PricingPage version="2" />
              </main>
              <Footer version="2" />
            </div>
          }
        />
        <Route
          path="/features"
          element={
            <div className="min-h-screen flex flex-col bg-[#020617]">
              <Navbar version="2" />
              <main className="flex-grow">
                <FeaturesPage version="2" />
              </main>
              <Footer version="2" />
            </div>
          }
        />

        {/* Version 3 - Vibrant Creative */}
        {/* <Route
          path="/3"
          element={
            <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-950 to-purple-950">
              <Navbar version="3" />
              <main className="flex-grow">
                <HomePage version="3" />
              </main>
              <Footer version="3" />
            </div>
          }
        />
        <Route
          path="/3/pricing"
          element={
            <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-950 to-purple-950">
              <Navbar version="3" />
              <main className="flex-grow">
                <PricingPage version="3" />
              </main>
              <Footer version="3" />
            </div>
          }
        />
        <Route
          path="/3/features"
          element={
            <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-950 to-purple-950">
              <Navbar version="3" />
              <main className="flex-grow">
                <FeaturesPage version="3" />
              </main>
              <Footer version="3" />
            </div>
          }
        /> */}

        {/* 404 - Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;