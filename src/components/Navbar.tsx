import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Layers, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "../lib/utils";

interface NavbarProps {
  version: "1" | "2" | "3";
}

export function Navbar({ version }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();
  
  const basePath = location.hash;
  console.log(basePath)

  const navItems = [
    { name: "Home", path: `/` },
    { name: "Features", path: `/features` },
    { name: "Pricing", path: `/pricing` },
  ];

  // Hide/show navbar on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const isActive = (path: string) => {
    if (path === basePath) {
      return location.pathname === basePath;
    }
    return location.pathname.startsWith(path);
  };

  // Version 2 - Modern floating pill with glassmorphism
  if (version === "2") {
    return (
      <>
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ 
            y: hidden ? -100 : 0, 
            opacity: hidden ? 0 : 1 
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl"
        >
          {/* Floating pill container */}
          <div className="relative">
            {/* Gradient border effect */}
            <div className="absolute -inset-[1px] bg-gradient-to-r from-violet-500 via-cyan-500 to-violet-500 rounded-full opacity-50 blur-sm" />
            
            {/* Main container */}
            <div className="relative flex items-center justify-between px-2 py-2 bg-slate-900/90 backdrop-blur-xl rounded-full border border-violet-500/20 shadow-2xl shadow-violet-500/10">
              {/* Logo */}
              <Link to={basePath} className="flex items-center space-x-2 pl-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-lg blur-md opacity-50" />
                  <div className="relative p-2 bg-gradient-to-br from-violet-600 to-cyan-600 rounded-lg">
                    <Layers className="h-5 w-5 text-white" />
                  </div>
                </div>
                <span className="text-lg font-bold bg-gradient-to-r from-white via-violet-200 to-cyan-200 bg-clip-text text-transparent">
                  AdminPortfolio
                </span>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-1" role="navigation" aria-label="Main navigation">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    aria-current={isActive(item.path) ? "page" : undefined}
                    className={cn(
                      "relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300",
                      isActive(item.path)
                        ? "text-white"
                        : "text-slate-400 hover:text-white"
                    )}
                  >
                    {isActive(item.path) && (
                      <motion.div
                        layoutId="navbar-pill"
                        className="absolute inset-0 bg-gradient-to-r from-violet-600/50 to-cyan-600/50 rounded-full"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{item.name}</span>
                  </Link>
                ))}
              </div>

              {/* CTA Button */}
              <div className="hidden md:block pr-2">
                <Link
                  to={`${basePath}/pricing`}
                  className="group relative inline-flex items-center px-5 py-2 text-sm font-semibold text-white overflow-hidden rounded-full"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-cyan-600 transition-all duration-300 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative flex items-center">
                    Get Started
                    <Sparkles className="ml-2 h-4 w-4" />
                  </span>
                </Link>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                className="md:hidden p-2 mr-2 text-slate-300 hover:text-white transition-colors rounded-full hover:bg-white/10"
              >
                {isOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
              </button>
            </div>
          </div>
        </motion.nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="fixed top-20 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-md md:hidden"
            >
              <div className="relative">
                <div className="absolute -inset-[1px] bg-gradient-to-r from-violet-500 to-cyan-500 rounded-3xl opacity-50 blur-sm" />
                <div className="relative p-6 bg-slate-900/95 backdrop-blur-xl rounded-3xl border border-violet-500/20 shadow-2xl">
                  <div className="flex flex-col space-y-3">
                    {navItems.map((item) => (
                      <Link
                        key={item.name}
                        to={item.path}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "px-4 py-3 text-base font-medium rounded-2xl transition-all duration-200 text-center",
                          isActive(item.path)
                            ? "bg-gradient-to-r from-violet-600/30 to-cyan-600/30 text-white border border-violet-500/30"
                            : "text-slate-300 hover:bg-white/5 hover:text-white"
                        )}
                      >
                        {item.name}
                      </Link>
                    ))}
                    <Link
                      to={`${basePath}/pricing`}
                      onClick={() => setIsOpen(false)}
                      className="mt-4 px-4 py-3 text-base font-semibold text-white text-center rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 transition-all duration-200"
                    >
                      Get Started
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </>
    );
  }

  // Version 1 - Keep existing
  const themeStyles = {
    "1": "bg-white/80 backdrop-blur-md border-b border-gray-200",
    "3": "bg-gradient-to-r from-purple-950/90 to-pink-950/90 backdrop-blur-md border-b border-purple-800/50",
  };

  const textStyles = {
    "1": "text-gray-900 hover:text-blue-600",
    "3": "text-white hover:text-pink-300",
  };

  const logoStyles = {
    "1": "text-gray-900",
    "3": "text-white",
  };

  const mobileMenuStyles = {
    "1": "bg-white border-gray-200",
    "3": "bg-purple-950 border-purple-800",
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        themeStyles[version as "1" | "3"]
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to={basePath} className="flex items-center space-x-2">
            <Layers className={cn("h-8 w-8", logoStyles[version as "1" | "3"])} />
            <span className={cn("text-xl font-bold", logoStyles[version as "1" | "3"])}>
              AdminPortfolio
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "relative px-3 py-2 text-sm font-medium transition-colors",
                  textStyles[version as "1" | "3"],
                  isActive(item.path) && "text-blue-600"
                )}
              >
                {item.name}
                {isActive(item.path) && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className={cn(
                      "absolute bottom-0 left-0 right-0 h-0.5",
                      version === "1" ? "bg-blue-600" : "bg-pink-400"
                    )}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
            
            <Link
              to={`${basePath}/pricing`}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                version === "1" && "bg-blue-600 text-white hover:bg-blue-700",
                version === "3" && "bg-gradient-to-r from-pink-500 to-purple-500 text-white"
              )}
            >
              Get Started
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              "md:hidden p-2 rounded-lg transition-colors",
              textStyles[version as "1" | "3"]
            )}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={cn(
              "md:hidden border-t mt-2 py-4",
              mobileMenuStyles[version as "1" | "3"]
            )}
          >
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                    textStyles[version as "1" | "3"],
                    isActive(item.path) && (
                      version === "1" ? "bg-blue-50 text-blue-600" :
                      "bg-purple-900/50 text-pink-300"
                    )
                  )}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                to={`${basePath}/pricing`}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "mx-4 mt-2 px-4 py-2 rounded-lg text-sm font-medium text-center transition-all",
                  version === "1" && "bg-blue-600 text-white",
                  version === "3" && "bg-gradient-to-r from-pink-500 to-purple-500 text-white"
                )}
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}