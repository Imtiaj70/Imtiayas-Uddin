import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { GraduationCap, Globe, Code2 } from "lucide-react";
import { Skills, Education, Languages } from "../data/Skills";

const tabs = ["Technologies", "Education", "Languages"];

/* ---------------- NETWORK DOT BACKGROUND ---------------- */
function InteractiveNetworkBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    let mouse = { x: null, y: null };

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener("mousemove", onMouseMove);

    const particleCount = 90;
    const maxDistance = 130;
    const mouseRadius = 170;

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
        ctx.fillStyle = "rgba(160,200,255,0.6)";
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => p.draw());

      particles.forEach((p1, i) => {
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

          if (dist < maxDistance) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);

            const opacity = (1 - dist / maxDistance) * 0.25;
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

            const opacity = (1 - dist / mouseRadius) * 0.6;
            ctx.strokeStyle = `rgba(80,220,255,${opacity})`;
            ctx.lineWidth = 1;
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

/* ---------------- SUMMARY SECTION ---------------- */
export default function SummarySection() {
  const [activeTab, setActiveTab] = useState("Technologies");

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  const sectionRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section
      id="summary"
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-gradient-to-b from-gray-900 to-black overflow-hidden"
    >
      {/* NETWORK DOT BACKGROUND */}
      <InteractiveNetworkBackground />

      {/* BACKGROUND ORBS */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          style={{
            x: useTransform(mouseXSpring, [-0.5, 0.5], [-60, 60]),
            y: useTransform(mouseYSpring, [-0.5, 0.5], [-60, 60]),
          }}
          className="absolute -top-40 -left-40 w-80 h-80 bg-emerald-500 blur-[128px] opacity-20 rounded-full"
        />
        <motion.div
          style={{
            x: useTransform(mouseXSpring, [-0.5, 0.5], [60, -60]),
            y: useTransform(mouseYSpring, [-0.5, 0.5], [60, -60]),
          }}
          className="absolute -bottom-40 -right-40 w-80 h-80 bg-cyan-500 blur-[128px] opacity-20 rounded-full"
        />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-emerald-400 text-sm font-semibold tracking-widest uppercase mb-3"
          >
            Resume
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white"
          >
            Technical <span className="text-emerald-400">Summary</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-gray-400 mt-4 max-w-2xl mx-auto text-sm md:text-base"
          >
            My technical proficiency across various programming languages, frameworks, and education.
          </motion.p>
        </motion.div>

        {/* TABS */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center mb-8 md:mb-12"
        >
          <div className="inline-flex p-1 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-4 md:px-6 py-2.5 md:py-3 text-xs md:text-sm font-medium rounded-xl transition-all duration-300 overflow-hidden ${
                  activeTab === tab
                    ? "text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-xl"
                    transition={{ type: "spring", duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Technologies Tab */}
        {activeTab === "Technologies" && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid sm:grid-cols-2 gap-4 md:gap-6 max-w-3xl mx-auto"
          >
            {Skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                custom={i}
                className="group p-4 md:p-5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-emerald-500/30 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-emerald-400" />
                    <span className="text-white text-sm font-medium">{skill.name}</span>
                  </div>
                  <span className="text-emerald-400 text-xs md:text-sm font-semibold">{skill.level}%</span>
                </div>
                <div className="h-1.5 md:h-2 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400"
                  />
                </div>
                {skill.description && (
                  <p className="text-gray-500 text-xs mt-2">{skill.description}</p>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Education Tab */}
        {activeTab === "Education" && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl mx-auto space-y-4 md:space-y-6"
          >
            {Education.map((edu, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="group p-5 md:p-6 rounded-xl md:rounded-2xl bg-white/[0.03] border border-white/5 hover:border-emerald-500/30 transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center">
                      <GraduationCap className="w-5 h-5 md:w-6 md:h-6 text-emerald-400" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <h3 className="text-white font-semibold text-base md:text-lg">{edu.title}</h3>
                      <span className="inline-flex px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium w-fit">
                        {edu.result}
                      </span>
                    </div>
                    <p className="text-gray-300 text-sm md:text-base">{edu.dept}</p>
                    <p className="text-gray-500 text-xs md:text-sm mt-1">{edu.institute}</p>
                    {edu.year && (
                      <p className="text-gray-500 text-xs mt-2">{edu.year}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Languages Tab */}
        {activeTab === "Languages" && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-3xl mx-auto"
          >
            <motion.p 
              variants={itemVariants}
              className="text-gray-400 text-center mb-6 md:mb-8 text-sm md:text-base"
            >
              Fluent in Bangla and English, with basic to intermediate Hindi. 
              Continuously improving language skills for global communication.
            </motion.p>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
              {Languages.map((lang, i) => (
                <motion.div
                  key={lang.name}
                  variants={itemVariants}
                  custom={i}
                  className="group text-center p-4 md:p-6 rounded-xl md:rounded-2xl bg-white/[0.03] border border-white/5 hover:border-emerald-500/30 transition-all duration-300"
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center mx-auto mb-2 md:mb-3">
                    <Globe className="w-5 h-5 md:w-6 md:h-6 text-emerald-400" />
                  </div>
                  <p className="text-white font-medium text-sm md:text-base">{lang.name}</p>
                  <p className="text-gray-500 text-xs mt-1">{lang.level}</p>
                  {lang.fluency && (
                    <div className="mt-2 h-1 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: lang.fluency }}
                        transition={{ duration: 0.8, delay: i * 0.1 }}
                        className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400"
                      />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}