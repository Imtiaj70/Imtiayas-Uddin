// src/components/Navbar.jsx
import React, { useState, useEffect } from "react";
import { Menu, X, Moon, Sun, Code2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#home", icon: "🏠" },
  { label: "About", href: "#about", icon: "👤" },
  { label: "Summary", href: "#summary", icon: "📊" },
  { label: "Portfolio", href: "#portfolio", icon: "🚀" },
  { label: "Testimonial", href: "#testimonial", icon: "💬" },
  { label: "Contact", href: "#contact", icon: "📧" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Update active link based on scroll position
      const sections = navLinks.map(link => link.href.substring(1));
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (currentSection) {
        setActiveLink(`#${currentSection}`);
      }
    };
    
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (href) => {
    setMobileOpen(false);
    setActiveLink(href);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    // Implement theme toggle logic here
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-gradient-to-r from-[#0a0a0a]/95 via-[#0a0a0a]/90 to-[#0a0a0a]/95 backdrop-blur-xl shadow-2xl shadow-black/30 border-b border-white/10"
            : "bg-gradient-to-b from-black/50 to-transparent backdrop-blur-sm"
        }`}
      >
        {/* Animated gradient line at bottom */}
        <motion.div
          animate={{
            background: [
              "linear-gradient(90deg, transparent, #10b981, #06b6d4, transparent)",
              "linear-gradient(90deg, transparent, #06b6d4, #10b981, transparent)",
            ]
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute bottom-0 left-0 w-full h-[1px]"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo with animation */}
            <motion.button
              onClick={() => handleClick("#home")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative group"
            >
              <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg blur opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
              <div className="relative flex items-center gap-2">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity }}
                  className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center"
                >
                  <Code2 className="w-4 h-4 md:w-5 md:h-5 text-black" />
                </motion.div>
                <span className="text-xl md:text-2xl font-bold text-white">
                  Imtiaj<span className="text-emerald-400">.</span>
                </span>
              </div>
            </motion.button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <motion.button
                  key={link.href}
                  onClick={() => handleClick(link.href)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative group px-4 py-2"
                >
                  {/* Active indicator */}
                  {activeLink === link.href && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-lg"
                      transition={{ type: "spring", duration: 0.5 }}
                    />
                  )}
                  
                  {/* Hover effect */}
                  <div className="absolute inset-0 bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <span className={`relative text-sm font-medium transition-colors duration-300 ${
                    activeLink === link.href 
                      ? "text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400"
                      : "text-gray-400 group-hover:text-white"
                  }`}>
                    {link.label}
                  </span>
                  
                  {/* Bottom line on hover */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute bottom-0 left-2 right-2 h-[2px] bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full origin-left"
                  />
                </motion.button>
              ))}
            </div>

            {/* Right side buttons */}
            <div className="flex items-center gap-2">
              {/* Theme toggle (optional) */}
              <motion.button
                onClick={toggleTheme}
                whileHover={{ scale: 1.1, rotate: 180 }}
                whileTap={{ scale: 0.9 }}
                className="hidden md:flex w-10 h-10 rounded-xl bg-white/5 border border-white/10 items-center justify-center text-gray-400 hover:text-white hover:border-emerald-500/30 transition-all duration-300"
              >
                {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </motion.button>

              {/* Hire me button (desktop) */}
              <motion.button
                onClick={() => handleClick("#contact")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden md:flex relative group px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-semibold text-sm overflow-hidden"
              >
                {/* Shine effect */}
                <motion.div
                  animate={{ x: ["0%", "200%"] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                />
                <span className="relative flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Hire Me
                </span>
              </motion.button>

              {/* Mobile menu button */}
              <motion.button
                onClick={() => setMobileOpen(!mobileOpen)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="md:hidden relative w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:border-emerald-500/30 transition-all duration-300"
              >
                <AnimatePresence mode="wait">
                  {mobileOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <X className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Menu className="w-5 h-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
              className="md:hidden bg-gradient-to-b from-[#0a0a0a]/98 to-black/98 backdrop-blur-xl border-t border-white/10 overflow-hidden"
            >
              <div className="px-4 py-4 space-y-2">
                {navLinks.map((link, index) => (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => handleClick(link.href)}
                    whileHover={{ x: 5 }}
                    className={`relative w-full text-left px-4 py-3 rounded-xl transition-all duration-300 group overflow-hidden ${
                      activeLink === link.href
                        ? "bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30"
                        : "hover:bg-white/5 border border-transparent"
                    }`}
                  >
                    {/* Active indicator */}
                    {activeLink === link.href && (
                      <motion.div
                        layoutId="activeMobileIndicator"
                        className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-400 to-cyan-400"
                        transition={{ type: "spring", duration: 0.5 }}
                      />
                    )}
                    
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{link.icon}</span>
                      <span className={`text-sm font-medium ${
                        activeLink === link.href
                          ? "text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400"
                          : "text-gray-400 group-hover:text-white"
                      }`}>
                        {link.label}
                      </span>
                    </div>
                  </motion.button>
                ))}

                {/* Mobile hire me button */}
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navLinks.length * 0.1 }}
                  onClick={() => handleClick("#contact")}
                  whileHover={{ scale: 1.02 }}
                  className="w-full mt-4 px-4 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-semibold text-sm flex items-center justify-center gap-2 group"
                >
                  <Sparkles className="w-4 h-4" />
                  Hire Me Now
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Progress bar (optional) */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400"
        style={{
          scaleX: useScrollProgress(),
          transformOrigin: "0%",
        }}
      />
    </>
  );
}

// Custom hook for scroll progress
const useScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollPx = document.documentElement.scrollTop;
      const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (scrollPx / winHeightPx) * 100;
      setProgress(scrolled / 100);
    };

    window.addEventListener("scroll", updateProgress);
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return progress;
};