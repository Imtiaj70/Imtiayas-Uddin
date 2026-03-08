// src/components/Footer.jsx
import React from "react";
import { motion } from "framer-motion";
import { 
  Heart, 
  Github, 
  Linkedin, 
  Twitter, 
  Mail,
  MapPin,
  Phone,
  Sparkles,
  ArrowUp,
  Code2,
  Globe,
  Coffee,
  Rocket
} from "lucide-react";

const links = [
  { name: "About", href: "about", icon: "👤" },
  { name: "Summary", href: "summary", icon: "📊" },
  { name: "Portfolio", href: "portfolio", icon: "🚀" },
  { name: "Testimonial", href: "testimonial", icon: "💬" },
  { name: "Contact", href: "contact", icon: "📧" },
];

const socialLinks = [
  { icon: Github, href: "https://github.com/Imtiaj70", label: "GitHub", color: "hover:text-gray-300" },
  { icon: Linkedin, href: "#", label: "LinkedIn", color: "hover:text-blue-400" },
  // { icon: Twitter, href: "#", label: "Twitter", color: "hover:text-sky-400" },
  { icon: Mail, href: "imtiajuddinsohag99@gmail.com", label: "Email", color: "hover:text-emerald-400" },
];

const technologies = ["React", "Node.js", "MongoDB", "Tailwind", "Next.js"];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleClick = (href) => {
    document.querySelector(`#${href}`)?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-gradient-to-b from-[#030303] to-[#0a0a0a] border-t border-white/5 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        {/* Gradient mesh */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.05),transparent_50%),radial-gradient(ellipse_at_bottom,rgba(6,182,212,0.05),transparent_50%)]" />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:72px_72px]" />
        </div>

        {/* Floating orbs */}
        <motion.div
          animate={{
            y: [0, 30, 0],
            x: [0, 20, 0],
          }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-20 left-20 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px]"
        />
        <motion.div
          animate={{
            y: [0, -30, 0],
            x: [0, -20, 0],
          }}
          transition={{ duration: 18, repeat: Infinity }}
          className="absolute bottom-20 right-20 w-64 h-64 bg-cyan-500/5 rounded-full blur-[80px]"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          {/* Brand section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-2 mb-4">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center"
              >
                <Code2 className="w-5 h-5 text-black" />
              </motion.div>
              <h3 className="text-2xl font-bold text-white">
                Imtiaj<span className="text-emerald-400">.</span>
              </h3>
            </div>
            
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Full Stack Developer crafting clean, scalable, and modern web solutions 
              from the beautiful Cox's Bazar, Bangladesh.
            </p>

            {/* Tech stack tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {technologies.map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400 hover:text-emerald-400 hover:border-emerald-500/30 transition-all duration-300"
                >
                  {tech}
                </motion.span>
              ))}
            </div>

            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 ${social.color} hover:border-emerald-500/30 transition-all duration-300 group relative`}
                >
                  <social.icon className="w-4 h-4" />
                  <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-xs bg-black/90 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10">
                    {social.label}
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-6 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              Quick Links
            </h4>
            <div className="space-y-3">
              {links.map((link, i) => (
                <motion.button
                  key={link.name}
                  onClick={() => handleClick(link.href)}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-3 text-gray-400 hover:text-emerald-400 transition-colors group w-full text-left"
                >
                  <span className="text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    {link.icon}
                  </span>
                  <span className="text-sm">{link.name}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-6 flex items-center gap-2">
              <Globe className="w-4 h-4 text-emerald-400" />
              Contact Info
            </h4>
            <div className="space-y-4">
              <motion.div 
                whileHover={{ x: 5 }}
                className="flex items-start gap-3 group"
              >
                <MapPin className="w-4 h-4 text-emerald-400 mt-1 flex-shrink-0" />
                <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">
                  Ukhiya-4750 Cox's Bazar,<br />Bangladesh
                </p>
              </motion.div>
              
              <motion.a 
                href="mailto:mohammadayas545@gmail.com"
                whileHover={{ x: 5 }}
                className="flex items-center gap-3 text-gray-400 hover:text-emerald-400 transition-colors group"
              >
                <Mail className="w-4 h-4 text-emerald-400" />
                <span className="text-sm break-all">imtiajuddinsohag99@gmail.com</span>
              </motion.a>
              
              <motion.a 
                href="tel:+8801863199573"
                whileHover={{ x: 5 }}
                className="flex items-center gap-3 text-gray-400 hover:text-emerald-400 transition-colors group"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span className="text-sm">+8801888213470</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Newsletter/Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-1"
          >
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-6 flex items-center gap-2">
              <Rocket className="w-4 h-4 text-emerald-400" />
              Availability
            </h4>
            
            <div className="p-5 rounded-2xl bg-gradient-to-br from-white/[0.03] to-transparent border border-white/10">
              <div className="flex items-center gap-3 mb-3">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-3 h-3 rounded-full bg-emerald-400"
                />
                <span className="text-white text-sm font-medium">Available for work</span>
              </div>
              
              <p className="text-gray-400 text-xs leading-relaxed mb-4">
                Currently accepting new projects and freelance opportunities. 
                Let's build something amazing together!
              </p>
              
              <motion.button
                onClick={() => handleClick("contact")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-black text-sm font-semibold hover:shadow-lg hover:shadow-emerald-500/25 transition-all duration-300"
              >
                Hire Me Now
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative pt-8 border-t border-white/5"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-gray-500 text-xs sm:text-sm flex items-center gap-1">
              © {currentYear} Imtiyas Uddin | 
              <span className="flex items-center gap-1 mx-1">
                Made with <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 animate-pulse" />
              </span>
              | All rights reserved
            </p>

            {/* Stats */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-gray-500 text-xs">
                <Coffee className="w-3.5 h-3.5" />
                <span>500+ cups of coffee</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-gray-600" />
              <div className="flex items-center gap-2 text-gray-500 text-xs">
                <Code2 className="w-3.5 h-3.5" />
                <span>50+ projects</span>
              </div>
            </div>

            {/* Back to top button */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.9 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full blur opacity-0 group-hover:opacity-50 transition-opacity" />
              <div className="relative w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-emerald-500/30 transition-all duration-300">
                <ArrowUp className="w-4 h-4" />
              </div>
            </motion.button>
          </div>

          {/* Decorative line */}
          <motion.div
            animate={{
              background: [
                "linear-gradient(90deg, transparent, #10b981, #06b6d4, transparent)",
                "linear-gradient(90deg, transparent, #06b6d4, #10b981, transparent)",
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute top-0 left-0 w-full h-px"
          />
        </motion.div>
      </div>

      {/* Backdrop decoration */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
    </footer>
  );
}