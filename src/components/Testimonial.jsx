// src/sections/Testimonial.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Quote, 
  Star, 
  ChevronLeft, 
  ChevronRight,
  Sparkles,
  MessageCircle,
  Heart,
  Twitter,
  Linkedin
} from "lucide-react";

const testimonials = [
  {
    text: "Imtiaj built our landing page with great attention to detail. Fast delivery and clear communication. Highly recommended! His understanding of modern web development and user experience is exceptional.",
    name: "Alice Roberts",
    role: "Product Manager",
    company: "devX Solutions",
    initials: "AR",
    color: "from-emerald-400 via-teal-400 to-cyan-400",
    bgColor: "from-emerald-500/20 to-cyan-500/20",
    rating: 5,
    avatar: "👩‍💼",
    social: { twitter: "#", linkedin: "#" }
  },
  {
    text: "The UI improvements boosted our conversion rate by 40%. Clean, modern, and maintainable code — exactly what we needed. The team was impressed by the attention to detail and performance optimization.",
    name: "harold jenkins",
    role: "CTO",
    company: "kodeLabs",
    initials: "LJ",
    color: "from-blue-400 via-indigo-400 to-purple-400",
    bgColor: "from-blue-500/20 to-purple-500/20",
    rating: 5,
    avatar: "👨‍💻",
    social: { twitter: "#", linkedin: "#" }
  },
  {
    text: "Great collaboration and creative solutions. The app looks and feels premium now. I am very grateful to work with you. The code quality and documentation made it easy for our team to maintain.",
    name: "kimberly ",
    role: "Founder",
    company: "Startup X",
    initials: "SK",
    color: "from-purple-400 via-pink-400 to-rose-400",
    bgColor: "from-purple-500/20 to-pink-500/20",
    rating: 5,
    avatar: "👩‍🎨",
    social: { twitter: "#", linkedin: "#" }
  },
  {
    text: "Exceptional developer with a keen eye for design. Delivered complex features ahead of schedule. Will definitely work with Ayas again on future projects.",
    name: "Michael Chen",
    role: "Lead Developer",
    company: "TechCorp",
    initials: "MC",
    color: "from-amber-400 via-orange-400 to-red-400",
    bgColor: "from-amber-500/20 to-red-500/20",
    rating: 5,
    avatar: "👨‍🔧",
    social: { twitter: "#", linkedin: "#" }
  },
  {
    name: "Emma Watson",
    role: "Product Designer",
    company: "Creative Studio",
    text: "The attention to detail and commitment to pixel-perfect implementation sets Ayas apart. Every interaction feels thoughtful and polished.",
    initials: "EW",
    color: "from-green-400 via-emerald-400 to-teal-400",
    bgColor: "from-green-500/20 to-teal-500/20",
    rating: 5,
    avatar: "👩‍🎨",
    social: { twitter: "#", linkedin: "#" }
  },
  {
    name: "James Wilson",
    role: "Startup Founder",
    company: "InnovateLabs",
    text: "Transformed our vision into reality. The scalability and performance of the application exceeded our expectations. A true professional.",
    initials: "JW",
    color: "from-pink-400 via-purple-400 to-indigo-400",
    bgColor: "from-pink-500/20 to-indigo-500/20",
    rating: 5,
    avatar: "👨‍🚀",
    social: { twitter: "#", linkedin: "#" }
  }
];

export default function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    if (!autoplay) return;

    const interval = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [autoplay]);

  const handlePrev = () => {
    setAutoplay(false);
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setAutoplay(false);
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
    exit: (direction) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.5,
      },
    }),
  };

  return (
    <section id="testimonial" className="relative py-24 md:py-32 bg-gradient-to-b from-[#030303] to-[#0a0a0a] overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        {/* Gradient mesh */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.1),transparent_50%),radial-gradient(ellipse_at_bottom,rgba(6,182,212,0.05),transparent_50%)]" />
        
        {/* Animated grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:72px_72px]" />
        </div>

        {/* Floating quote marks */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -30, 0],
              x: [0, 20, 0],
              rotate: [0, 10, 0],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              delay: i * 2,
            }}
            className="absolute text-white/5"
            style={{
              top: `${20 + i * 15}%`,
              left: `${10 + i * 20}%`,
            }}
          >
            <Quote className="w-24 h-24" />
          </motion.div>
        ))}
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 mb-6"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span className="text-emerald-400 text-sm font-medium">Testimonials</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white"
          >
            What{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              Clients Say
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-4 text-gray-400 max-w-2xl mx-auto"
          >
            Don't just take my word for it — hear from some of my satisfied clients
            about their experience working with me.
          </motion.p>
        </motion.div>

        {/* Desktop grid view (hidden on mobile) */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((testimonial, i) => (
            <TestimonialCard key={i} testimonial={testimonial} index={i} />
          ))}
        </div>

        {/* Mobile/Tablet carousel view */}
        <div className="lg:hidden">
          {/* Carousel navigation */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handlePrev}
              className="p-3 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-emerald-500/30 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            
            {/* Dots indicator */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setAutoplay(false);
                    setDirection(i > activeIndex ? 1 : -1);
                    setActiveIndex(i);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === activeIndex 
                      ? 'w-8 bg-gradient-to-r from-emerald-500 to-cyan-500' 
                      : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleNext}
              className="p-3 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-emerald-500/30 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Carousel */}
          <div className="relative h-[400px] overflow-hidden">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute w-full"
              >
                <TestimonialCard 
                  testimonial={testimonials[activeIndex]} 
                  index={activeIndex}
                  featured={true}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* View all link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12 lg:mt-16"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:border-emerald-500/30 transition-all group"
          >
            <span>View all testimonials</span>
            <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

// Testimonial Card Component
const TestimonialCard = ({ testimonial, index, featured = false }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative h-full"
    >
      {/* Main card */}
      <motion.div
        whileHover={{ y: -5 }}
        transition={{ type: "spring", stiffness: 300 }}
        className="relative h-full p-8 rounded-3xl bg-gradient-to-br from-white/[0.03] to-transparent border border-white/10 hover:border-transparent transition-all duration-500 overflow-hidden"
      >
        {/* Animated gradient border */}
        <motion.div
          animate={{
            background: isHovered
              ? [
                  `linear-gradient(45deg, ${testimonial.color.split(' ')[0].replace('from-', '').replace('-400', '-500')}, ${testimonial.color.split(' ')[2].replace('to-', '').replace('-400', '-500')})`,
                  `linear-gradient(225deg, ${testimonial.color.split(' ')[0].replace('from-', '').replace('-400', '-500')}, ${testimonial.color.split(' ')[2].replace('to-', '').replace('-400', '-500')})`,
                  `linear-gradient(45deg, ${testimonial.color.split(' ')[0].replace('from-', '').replace('-400', '-500')}, ${testimonial.color.split(' ')[2].replace('to-', '').replace('-400', '-500')})`
                ]
              : "none"
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ padding: '1px', borderRadius: 'inherit' }}
        >
          <div className="w-full h-full bg-[#030303] rounded-3xl" />
        </motion.div>

        {/* Background gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

        {/* Content */}
        <div className="relative z-10">
          {/* Quote icon */}
          <motion.div
            animate={{
              rotate: isHovered ? [0, 10, -10, 0] : 0,
              scale: isHovered ? 1.1 : 1,
            }}
            transition={{ duration: 0.5 }}
            className="mb-4"
          >
            <Quote className={`w-10 h-10 bg-gradient-to-r ${testimonial.color} bg-clip-text text-transparent`} />
          </motion.div>

          {/* Rating stars */}
          <div className="flex gap-1 mb-4">
            {[...Array(testimonial.rating)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              </motion.div>
            ))}
          </div>

          {/* Testimonial text */}
          <p className="text-gray-300 leading-relaxed text-sm md:text-base mb-6 line-clamp-4">
            "{testimonial.text}"
          </p>

          {/* Author info */}
          <div className="flex items-center gap-4">
            {/* Avatar with gradient */}
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className={`relative w-14 h-14 rounded-full bg-gradient-to-br ${testimonial.color} p-[2px] shrink-0`}
            >
              <div className="w-full h-full rounded-full bg-[#030303] flex items-center justify-center overflow-hidden">
                <span className="text-2xl">{testimonial.avatar}</span>
              </div>
              {/* Online indicator */}
              {featured && (
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#030303]"
                />
              )}
            </motion.div>

            <div className="flex-1">
              <h4 className="text-white font-semibold text-base">{testimonial.name}</h4>
              <p className="text-gray-500 text-xs">
                {testimonial.role} at {testimonial.company}
              </p>
              
              {/* Social links */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
                transition={{ duration: 0.3 }}
                className="flex gap-2 mt-2"
              >
                <a href={testimonial.social.twitter} className="text-gray-500 hover:text-cyan-400 transition-colors">
                  <Twitter className="w-3 h-3" />
                </a>
                <a href={testimonial.social.linkedin} className="text-gray-500 hover:text-blue-400 transition-colors">
                  <Linkedin className="w-3 h-3" />
                </a>
              </motion.div>
            </div>
          </div>

          {/* Decorative elements */}
          <motion.div
            animate={{
              scale: isHovered ? [1, 1.2, 1] : 1,
              opacity: isHovered ? [0.1, 0.2, 0.1] : 0.1,
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-full blur-2xl"
          />

          {/* Heart icon on hover */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="absolute top-4 right-4"
          >
            <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};