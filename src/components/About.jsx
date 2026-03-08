// src/sections/About.jsx
import React, { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  MapPin,
  Code2,
  Server,
  Palette,
  Zap,
  Cpu,
  Globe,
  Smartphone,
  Layers,
  Award,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Download,
  Sparkles,
  Rocket
} from "lucide-react";

const profileImage = "/images/Imtiyas.jpg";

// Enhanced highlights with all your roles
const highlights = [
  {
    icon: Code2,
    label: "Frontend Developer",
    desc: "React, Next.js, Tailwind, Framer Motion",
    color: "from-blue-400 to-cyan-400",
    gradient: "from-blue-500/20 to-cyan-500/20"
  },
  {
    icon: Server,
    label: "Backend Developer",
    desc: "Node.js, Express, MongoDB,",
    color: "from-emerald-400 to-teal-400",
    gradient: "from-emerald-500/20 to-teal-500/20"
  },
  {
    icon: Palette,
    label: "UI/UX Designer",
    desc: "Figma, Framer, Responsive Design, ",
    color: "from-purple-400 to-pink-400",
    gradient: "from-purple-500/20 to-pink-500/20"
  },
  {
    icon: Layers,
    label: "MERN Stack Dev",
    desc: "MongoDB, Express, React, Node.js",
    color: "from-amber-400 to-orange-400",
    gradient: "from-amber-500/20 to-orange-500/20"
  },
  {
    icon: Cpu,
    label: "Full Stack Developer",
    desc: "End-to-end solutions, REST APIs, Cloud",
    color: "from-indigo-400 to-purple-400",
    gradient: "from-indigo-500/20 to-purple-500/20"
  },
  // {
  //   icon: Globe,
  //   label: "Web Architect",
  //   desc: "Scalable Systems, Microservices, DevOps",
  //   color: "from-rose-400 to-red-400",
  //   gradient: "from-rose-500/20 to-red-500/20"
  // },
];

// Skills with percentages
const skills = [
  { name: "Frontend Development", level: 95, color: "from-blue-400 to-cyan-400" },
  { name: "Backend Development", level: 90, color: "from-emerald-400 to-teal-400" },
  { name: "UI/UX Design", level: 85, color: "from-purple-400 to-pink-400" },
  { name: "MERN Stack", level: 92, color: "from-amber-400 to-orange-400" },
];

// Stats
const stats = [
  { icon: Code2, value: "50+", label: "Projects", color: "from-blue-400 to-cyan-400" },
  { icon: Award, value: "3+", label: "Years Experience", color: "from-emerald-400 to-teal-400" },
  { icon: Smartphone, value: "20+", label: "Happy Clients", color: "from-purple-400 to-pink-400" },
  { icon: Rocket, value: "100%", label: "Commitment", color: "from-amber-400 to-orange-400" },
];

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState(0);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section id="about" className="relative py-24 md:py-32 bg-gradient-to-b from-[#030303] to-[#0a0a0a] overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.1),transparent_50%),radial-gradient(ellipse_at_bottom,rgba(6,182,212,0.05),transparent_50%)]" />

        {/* Animated grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:72px_72px]" />
        </div>

        {/* Floating orbs */}
        <motion.div
          animate={{ y: [0, 50, 0], x: [0, 30, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-20 left-20 w-72 h-72 bg-emerald-500/10 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ y: [0, -50, 0], x: [0, -30, 0] }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-20 right-20 w-72 h-72 bg-cyan-500/10 rounded-full blur-[100px]"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 mb-6"
          >
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span className="text-emerald-400 text-sm font-medium">About Me</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white"
          >
            Who is{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400">
              Imtiyas Uddin?
            </span>
          </motion.h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left - Image Card with 3D Effect */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
            className="relative"
          >
            {/* Floating badges */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute -top-8 -right-8 z-10 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-black text-sm font-medium shadow-xl"
            >
              <span className="flex items-center gap-2">
                <Rocket className="w-4 h-4" />
                Available for work
              </span>
            </motion.div>

            {/* Role tags - floating */}
            {["Frontend", "Backend", "UI/UX", "MERN"].map((role, i) => (
              <motion.div
                key={role}
                animate={{
                  y: [0, -15, 0],
                  x: [0, i % 2 === 0 ? 10 : -10, 0]
                }}
                transition={{ duration: 5 + i, repeat: Infinity }}
                className={`absolute ${i === 0 ? 'top-20 -left-12' :
                  i === 1 ? 'bottom-20 -right-12' :
                    i === 2 ? 'bottom-40 -left-12' :
                      'top-40 -right-12'
                  } px-3 py-1.5 rounded-full bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-medium backdrop-blur-sm z-20`}
              >
                {role} Dev
              </motion.div>
            ))}

            {/* Main image container with 3D rotation */}
            <motion.div
              whileHover={{ rotateY: 5, rotateX: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative perspective-1000"
              style={{ y }}
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden relative group">
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />

                {/* Animated border */}
                <motion.div
                  animate={{
                    background: [
                      "linear-gradient(45deg, #10b981, #06b6d4, #8b5cf6)",
                      "linear-gradient(225deg, #10b981, #06b6d4, #8b5cf6)",
                      "linear-gradient(45deg, #10b981, #06b6d4, #8b5cf6)"
                    ]
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20"
                  style={{ padding: '2px', borderRadius: 'inherit' }}
                >
                  <div className="w-full h-full bg-[#030303] rounded-3xl" />
                </motion.div>

                {/* Image */}
                <img
                  src={profileImage}
                  alt="Imtiyas Uddin"
                  className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
                />

                {/* Content overlay */}
                <div className="absolute inset-0 z-30 flex flex-col justify-end p-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-3xl md:text-4xl font-bold text-white mb-2"
                  >
                    Imtiyas Uddin
                  </motion.h3>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex flex-wrap gap-2 mb-4"
                  >
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs">
                      Frontend
                    </span>
                    <span className="px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs">
                      Backend
                    </span>
                    <span className="px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-400 text-xs">
                      UI/UX
                    </span>
                    <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs">
                      MERN
                    </span>
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-gray-300 text-sm flex items-center gap-2"
                  >
                    <MapPin className="w-4 h-4 text-emerald-400" />
                    Cox's Bazar, Bangladesh
                  </motion.p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Role tabs */}
            <div className="flex flex-wrap gap-2">
              {["Frontend Dev", "Backend Dev", "UI/UX Designer", "MERN Stack"].map((role, i) => (
                <motion.button
                  key={role}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab(i)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${activeTab === i
                    ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-black'
                    : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
                    }`}
                >
                  {role}
                </motion.button>
              ))}
            </div>

            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-4"
            >
              <p className="text-gray-300 leading-relaxed text-lg">
                I'm a passionate <span className="text-emerald-400 font-semibold">Full Stack Developer</span>{" "}
                who loves building complete web solutions from scratch. With expertise in both frontend
                and backend technologies, I create seamless, performant, and beautiful web applications.
              </p>
              <p className="text-gray-400 leading-relaxed">
                As a <span className="text-cyan-400">MERN Stack developer</span>, I specialize in MongoDB,
                Express.js, React, and Node.js. I also have a strong eye for{" "}
                <span className="text-purple-400">UI/UX design</span>, ensuring that every project
                I build is not only functional but also visually appealing and user-friendly.
              </p>
            </motion.div>

            {/* Stats grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="p-4 rounded-xl bg-white/5 border border-white/10 text-center group"
                >
                  <div className={`w-10 h-10 mx-auto rounded-lg bg-gradient-to-r ${stat.color} bg-opacity-20 flex items-center justify-center mb-2`}>
                    <stat.icon className="w-5 h-5 text-emerald-400" />
                  </div>
                  <p className="text-white font-bold text-lg">{stat.value}</p>
                  <p className="text-gray-400 text-xs">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Skills bars */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-4"
            >
              {skills.map((skill, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-300 text-sm">{skill.name}</span>
                    <span className="text-emerald-400 text-sm">{skill.level}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                    />
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Highlights grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              {highlights.map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="group relative p-4 rounded-xl bg-white/5 border border-white/10 overflow-hidden"
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  <div className="relative z-10">
                    <item.icon className={`w-5 h-5 bg-gradient-to-r ${item.color} bg-clip-text text-transparent mb-2`} />
                    <p className="text-white text-sm font-medium">{item.label}</p>
                    <p className="text-gray-400 text-xs mt-1">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-semibold flex items-center gap-2 group"
              >
                <Rocket className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                Hire Me
              </motion.a>

              <motion.a
                href="#portfolio"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-xl border border-white/10 text-white hover:bg-white/5 transition-all duration-300 flex items-center gap-2"
              >
                <Code2 className="w-4 h-4" />
                View Work
              </motion.a>


              <motion.a
                href="/images/my_cv.pdf"
                download
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group flex items-center gap-2 px-10 py-4 border border-white/10 hover:border-white/25 text-white rounded-xl transition-all duration-300 hover:bg-white/5"
              >
                <Download className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
                Download Resume
              </motion.a>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex gap-3 pt-2"
            >
              {[
                // { icon: Github, href: "#", label: "GitHub" },
                // { icon: Linkedin, href: "#", label: "LinkedIn" },
                // { icon: Twitter, href: "#", label: "Twitter" },
                // { icon: Mail, href: "mailto:imtiyas@email.com", label: "Email" },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-emerald-400 hover:border-emerald-500/30 transition-all duration-300 relative group"
                >
                  <social.icon className="w-4 h-4" />
                  <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-xs bg-black/90 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10">
                    {social.label}
                  </span>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </section>
  );
}