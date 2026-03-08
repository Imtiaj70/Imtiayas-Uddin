// src/sections/Portfolio.jsx
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Github,
  Code2,
  Sparkles,
  Eye,
  Star,
  GitBranch,
  Rocket
} from "lucide-react";

function InteractiveNetworkBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    let mouse = { x: null, y: null };

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener("mousemove", onMouseMove);

    const particleCount = 110;
    const maxDistance = 140;
    const mouseRadius = 180;

    const particles = [];

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.8 + 0.6;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(160, 200, 255, 0.65)";
        ctx.shadowBlur = 6;
        ctx.shadowColor = "rgba(100, 180, 255, 0.4)";
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.draw();
      });

      particles.forEach((p1, i) => {
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

          if (dist < maxDistance) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);

            const opacity = (1 - dist / maxDistance) * 0.3;
            ctx.strokeStyle = `rgba(100,160,255,${opacity})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }

        if (mouse.x !== null && mouse.y !== null) {
          const dist = Math.hypot(mouse.x - p1.x, mouse.y - p1.y);

          if (dist < mouseRadius) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouse.x, mouse.y);

            const opacity = (1 - dist / mouseRadius) * 0.7;
            ctx.strokeStyle = `rgba(80,220,255,${opacity})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0"
    />
  );
}

const projects = [
  {
    title: "Productivity Dashboard",
    desc: "A full-stack productivity tool with real-time collaboration, event management, and analytics dashboard. Features drag-drop interfaces and real-time updates.",
    tags: ["React", "Node.js", "MongoDB", "Socket.io"],
    color: "from-emerald-400 via-teal-400 to-cyan-400",
    bgColor: "from-emerald-500/20 to-teal-500/20",
    icon: "🚀",
    stats: { views: "2.5k", stars: "156", forks: "34" },
    liveUrl: "https://clabspare.web.app/",
    githubUrl: "https://github.com/Imtiaj70/ClabSphere-client",
    featured: true
  },
  {
    title: "E-Commerce Platform",
    desc: "Modern e-commerce platform with payment integration, inventory management, and responsive design. Includes admin dashboard and analytics.",
    tags: ["Next.js", "Express", "Tailwind", "Stripe"],
    color: "from-blue-400 via-indigo-400 to-purple-400",
    bgColor: "from-blue-500/20 to-purple-500/20",
    icon: "🛍️",
    stats: { views: "3.2k", stars: "243", forks: "67" },
    liveUrl: "#",
    githubUrl: "#",
    featured: true
  },
  // You can uncomment other projects as needed
];

const categories = ["All", "Featured", "Web Apps"];

export default function PortfolioSection() {
  const [filter, setFilter] = useState("All");
  const [hoveredId, setHoveredId] = useState(null);

  const filteredProjects = filter === "All"
    ? projects
    : filter === "Featured"
      ? projects.filter(p => p.featured)
      : projects;

  return (
    <section id="portfolio" className="relative py-24 md:py-32 bg-gradient-to-b from-[#030303] to-[#0a0a0a] overflow-hidden">
      {/* Animated background */}
      <InteractiveNetworkBackground />
      
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.1),transparent_50%),radial-gradient(ellipse_at_bottom,rgba(6,182,212,0.05),transparent_50%)]" />

        {/* Animated grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:72px_72px]" />
        </div>

        {/* Floating orbs */}
        <motion.div
          animate={{
            y: [0, 50, 0],
            x: [0, 30, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-20 left-20 w-72 h-72 bg-emerald-500/10 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            y: [0, -50, 0],
            x: [0, -30, 0],
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-20 right-20 w-72 h-72 bg-cyan-500/10 rounded-full blur-[100px]"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6"
          >
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span className="text-emerald-400 text-sm font-medium">My Portfolio</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white"
          >
            Featured{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              Projects
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-4 text-gray-400 max-w-2xl mx-auto"
          >
            Showcasing my best work — from full-stack applications to AI-powered tools.
            Each project reflects my passion for clean code and great user experiences.
          </motion.p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat, index) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(cat)}
              className={`relative px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 overflow-hidden group
                ${filter === cat
                  ? 'text-black'
                  : 'text-gray-400 hover:text-white'
                }`}
            >
              {filter === cat && (
                <motion.div
                  layoutId="activeFilter"
                  className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500"
                  transition={{ type: "spring", duration: 0.5 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {cat === "All" && <Code2 className="w-4 h-4" />}
                {cat === "Featured" && <Star className="w-4 h-4" />}
                {cat === "Web Apps" && <Rocket className="w-4 h-4" />}
                {cat}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                onHoverStart={() => setHoveredId(i)}
                onHoverEnd={() => setHoveredId(null)}
                className="group relative"
              >
                {/* Card container with 3D effect */}
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-white/[0.03] to-transparent border border-white/10 hover:border-transparent transition-all duration-500"
                >
                  {/* Animated gradient border */}
                  <motion.div
                    animate={{
                      background: project.featured && hoveredId === i
                        ? [
                          "linear-gradient(45deg, #10b981, #06b6d4, #8b5cf6)",
                          "linear-gradient(225deg, #10b981, #06b6d4, #8b5cf6)",
                          "linear-gradient(45deg, #10b981, #06b6d4, #8b5cf6)"
                        ]
                        : "none"
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ padding: '2px', borderRadius: 'inherit' }}
                  >
                    <div className="w-full h-full bg-[#030303] rounded-3xl" />
                  </motion.div>

                  {/* Project preview area */}
                  <div className={`relative h-56 bg-gradient-to-br ${project.bgColor} overflow-hidden`}>
                    {/* Animated pattern */}
                    <motion.div
                      animate={{
                        rotate: [0, 360],
                      }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 opacity-30"
                    >
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.1)_0px,transparent_50%)]" />
                    </motion.div>

                    {/* Grid overlay */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px]" />

                    {/* Project icon/avatar */}
                    <motion.div
                      animate={{
                        y: [0, -10, 0],
                      }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="relative">
                        <motion.div
                          animate={{
                            scale: [1, 1.2, 1],
                            rotate: [0, 360],
                          }}
                          transition={{ duration: 10, repeat: Infinity }}
                          className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-full blur-xl"
                        />
                        <div className="relative w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-2xl">
                          <span className="text-4xl transform group-hover:scale-110 transition-transform">
                            {project.icon}
                          </span>
                        </div>
                      </div>
                    </motion.div>

                    {/* Featured badge */}
                    {project.featured && (
                      <motion.div
                        initial={{ x: 100 }}
                        animate={{ x: 0 }}
                        className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-xs font-semibold text-black flex items-center gap-1 shadow-lg"
                      >
                        <Star className="w-3 h-3 fill-current" />
                        Featured
                      </motion.div>
                    )}

                    {/* Hover overlay with actions */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex items-end justify-center p-6"
                    >
                      <div className="flex gap-3 w-full">
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 text-black text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-emerald-500/25 transition-all"
                        >
                          <Eye className="w-4 h-4" />
                          Live Demo
                        </motion.a>
                        <motion.a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white/10 backdrop-blur text-white text-sm font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all"
                        >
                          <Github className="w-4 h-4" />
                          Code
                        </motion.a>
                      </div>
                    </motion.div>
                  </div>

                  {/* Project details */}
                  <div className="p-6">
                    <h3 className="text-white font-bold text-xl mb-2 flex items-center gap-2">
                      {project.title}
                      {project.featured && (
                        <Sparkles className="w-4 h-4 text-emerald-400" />
                      )}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
                      {project.desc}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.tags.map((tag) => (
                        <motion.span
                          key={tag}
                          whileHover={{ scale: 1.1 }}
                          className="px-3 py-1 rounded-full text-xs bg-white/5 text-gray-300 border border-white/10 hover:border-emerald-500/30 hover:text-emerald-400 transition-all duration-300"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>

                    {/* Stats */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredId === i ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-center gap-4 mt-4 pt-4 border-t border-white/5"
                    >
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Eye className="w-3 h-3" />
                        {project.stats.views}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Star className="w-3 h-3" />
                        {project.stats.stars}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <GitBranch className="w-3 h-3" />
                        {project.stats.forks}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View more link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.05, x: 5 }}
            className="inline-flex items-center gap-2 text-gray-400 hover:text-emerald-400 transition-colors group"
          >
            <span>View all projects on GitHub</span>
            <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}