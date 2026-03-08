// src/sections/Contact.jsx
import emailjs from '@emailjs/browser';
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  MapPin,
  Mail,
  Phone,
  Loader2,
  Github,
  Linkedin,
  Twitter,
  Sparkles,
  MessageCircle,
  Clock,
  CheckCircle,
  Globe
} from "lucide-react";

export default function ContactSection() {
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [sending, setSending] = useState(false);
  const [focusedField, setFocusedField] = useState(null);



  // ... তোমার কম্পোনেন্টের ভিতরে

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    try {
      await emailjs.send(
        "service_a2k534b",
        "template_gmuvvqh",
        {
          full_name: form.full_name,
          email: form.email,
          phone: form.phone,
          subject: form.subject || "No subject",
          message: form.message,
        },
        "OcjoEGGQpe-Y8oGJg"
      );

      toast.success("Message sent successfully!", {
        description: "I'll get back to you within 24 hours.",
        icon: <CheckCircle className="w-4 h-4 text-emerald-400" />,
      });

      setForm({
        full_name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });

    } catch (error) {
      console.error("Email error:", error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setSending(true);

  //   // Simulate API call
  //   await new Promise(resolve => setTimeout(resolve, 2000));

  //   // Success notification
  //   toast.success("Message sent successfully!", {
  //     description: "I'll get back to you within 24 hours.",
  //     icon: <CheckCircle className="w-4 h-4 text-emerald-400" />,
  //   });

  //   setForm({ full_name: "", email: "", phone: "", subject: "", message: "" });
  //   setSending(false);
  // };

  const handleChange = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const contactInfo = [
    {
      icon: MapPin,
      label: "Address",
      value: "Ukhiya-4750 Cox's Bazar, Bangladesh",
      color: "from-emerald-400 to-teal-400",
      delay: 0.2,
    },
    {
      icon: Mail,
      label: "Email",
      value: "imtiajuddinsohag99@gmail.com",
      color: "from-blue-400 to-cyan-400",
      delay: 0.3,
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+8801888213470",
      color: "from-purple-400 to-pink-400",
      delay: 0.4,
    },
    {
      icon: Clock,
      label: "Working Hours",
      value: "Mon - Fri, 9:00 AM - 6:00 PM",
      color: "from-amber-400 to-orange-400",
      delay: 0.5,
    },
  ];

  const socialLinks = [
    { icon: Github, label: "https://github.com/Imtiaj70", href: "#", color: "hover:text-gray-300" },
    { icon: Linkedin, label: "LinkedIn", href: "#", color: "hover:text-blue-400" },
    // { icon: Twitter, label: "Twitter", href: "#", color: "hover:text-sky-400" },
    { icon: Globe, label: "Portfolio", href: "#", color: "hover:text-emerald-400" },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-gradient-to-b from-[#030303] to-[#0a0a0a] overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        {/* Gradient mesh */}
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

        {/* Decorative lines */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
          <div className="absolute bottom-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
        </div>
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
            <span className="text-emerald-400 text-sm font-medium">Get In Touch</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white"
          >
            Let's{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              Work Together
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-4 text-gray-400 max-w-2xl mx-auto"
          >
            Have a project in mind? I'd love to hear about it.
            Send me a message and let's create something amazing together.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact info sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Profile card */}
            <motion.div
              whileHover={{ y: -5 }}
              className="relative p-6 rounded-3xl bg-gradient-to-br from-white/[0.03] to-transparent border border-white/10 overflow-hidden group"
            >
              {/* Animated gradient border */}
              <motion.div
                animate={{
                  background: [
                    "linear-gradient(45deg, #10b981, #06b6d4, #8b5cf6)",
                    "linear-gradient(225deg, #10b981, #06b6d4, #8b5cf6)",
                    "linear-gradient(45deg, #10b981, #06b6d4, #8b5cf6)"
                  ]
                }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ padding: '1px', borderRadius: 'inherit' }}
              >
                <div className="w-full h-full bg-[#030303] rounded-3xl" />
              </motion.div>

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400 p-[2px]"
                  >
                    <div className="w-full h-full rounded-2xl bg-[#030303] flex items-center justify-center">
                      <span className="text-2xl">👨‍💻</span>
                    </div>
                  </motion.div>
                  <div>
                    <h3 className="text-white font-bold text-lg">Imtiyas Uddin</h3>
                    <p className="text-emerald-400 text-sm">Full Stack Developer</p>
                  </div>
                </div>

                <div className="flex gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs border border-emerald-500/20">
                    Available for work
                  </span>
                  {/* <span className="px-3 py-1 rounded-full bg-white/5 text-gray-400 text-xs border border-white/10">
                    UTC+6
                  </span> */}
                </div>

                <p className="text-gray-400 text-sm leading-relaxed">
                  I'm currently accepting new projects and would love to discuss your ideas.
                  Response time is typically within 24 hours.
                </p>
              </div>
            </motion.div>

            {/* Contact info cards */}
            <div className="space-y-4">
              {contactInfo.map((info, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: info.delay }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="group relative p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-transparent transition-all duration-300 overflow-hidden"
                >
                  {/* Hover gradient */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-r ${info.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                  />

                  <div className="relative z-10 flex items-start gap-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${info.color} bg-opacity-10`}>
                      <info.icon className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
                        {info.label}
                      </p>
                      <p className="text-white text-sm font-medium">{info.value}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="pt-4"
            >
              <h4 className="text-gray-400 text-sm mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                Connect with me
              </h4>
              <div className="flex gap-3">
                {socialLinks.map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    whileHover={{ scale: 1.2, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 ${social.color} hover:border-emerald-500/30 transition-all duration-300 group`}
                  >
                    <social.icon className="w-5 h-5" />
                    <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {social.label}
                    </span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <motion.form
              onSubmit={handleSubmit}
              className="relative p-6 md:p-8 rounded-3xl bg-gradient-to-br from-white/[0.03] to-transparent border border-white/10 overflow-hidden group"
            >
              {/* Animated background */}
              <motion.div
                animate={{
                  background: [
                    "radial-gradient(circle at 0% 0%, rgba(16,185,129,0.1), transparent 50%)",
                    "radial-gradient(circle at 100% 100%, rgba(6,182,212,0.1), transparent 50%)",
                    "radial-gradient(circle at 0% 0%, rgba(16,185,129,0.1), transparent 50%)",
                  ]
                }}
                transition={{ duration: 10, repeat: Infinity }}
                className="absolute inset-0"
              />

              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  Send a Message
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Send className="w-5 h-5 text-emerald-400" />
                  </motion.div>
                </h3>

                <div className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    {/* Name field */}
                    <motion.div
                      animate={focusedField === 'name' ? { scale: 1.02 } : { scale: 1 }}
                      className="space-y-2"
                    >
                      <label className="text-gray-400 text-xs uppercase tracking-wider flex items-center gap-1">
                        Full Name <span className="text-emerald-400">*</span>
                      </label>
                      <input
                        type="text"
                        value={form.full_name}
                        onChange={handleChange("full_name")}
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                        required
                        placeholder="John Doe"
                        className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:border-emerald-500/40 focus:ring-1 focus:ring-emerald-500/20 transition-all duration-300"
                      />
                    </motion.div>

                    {/* Email field */}
                    <motion.div
                      animate={focusedField === 'email' ? { scale: 1.02 } : { scale: 1 }}
                      className="space-y-2"
                    >
                      <label className="text-gray-400 text-xs uppercase tracking-wider flex items-center gap-1">
                        Email Address <span className="text-emerald-400">*</span>
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={handleChange("email")}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        required
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:border-emerald-500/40 focus:ring-1 focus:ring-emerald-500/20 transition-all duration-300"
                      />
                    </motion.div>

                    {/* Phone field */}
                    <motion.div
                      animate={focusedField === 'phone' ? { scale: 1.02 } : { scale: 1 }}
                      className="space-y-2"
                    >
                      <label className="text-gray-400 text-xs uppercase tracking-wider">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={handleChange("phone")}
                        onFocus={() => setFocusedField('phone')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="+880 123 456 789"
                        className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:border-emerald-500/40 focus:ring-1 focus:ring-emerald-500/20 transition-all duration-300"
                      />
                    </motion.div>

                    {/* Subject field */}
                    <motion.div
                      animate={focusedField === 'subject' ? { scale: 1.02 } : { scale: 1 }}
                      className="space-y-2"
                    >
                      <label className="text-gray-400 text-xs uppercase tracking-wider">
                        Subject
                      </label>
                      <input
                        type="text"
                        value={form.subject}
                        onChange={handleChange("subject")}
                        onFocus={() => setFocusedField('subject')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="Project discussion"
                        className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:border-emerald-500/40 focus:ring-1 focus:ring-emerald-500/20 transition-all duration-300"
                      />
                    </motion.div>
                  </div>

                  {/* Message field */}
                  <motion.div
                    animate={focusedField === 'message' ? { scale: 1.02 } : { scale: 1 }}
                    className="space-y-2"
                  >
                    <label className="text-gray-400 text-xs uppercase tracking-wider flex items-center gap-1">
                      Message <span className="text-emerald-400">*</span>
                    </label>
                    <textarea
                      value={form.message}
                      onChange={handleChange("message")}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      required
                      rows={5}
                      placeholder="Tell me about your project..."
                      className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:border-emerald-500/40 focus:ring-1 focus:ring-emerald-500/20 transition-all duration-300 resize-none"
                    />
                  </motion.div>

                  {/* Submit button */}
                  <motion.button
                    type="submit"
                    disabled={sending}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="relative w-full px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-semibold rounded-xl overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {/* Shine effect */}
                    <motion.div
                      animate={{ x: ["0%", "200%"] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                    />

                    <span className="relative flex items-center justify-center gap-2">
                      {sending ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Send Message
                        </>
                      )}
                    </span>
                  </motion.button>

                  {/* Form footer */}
                  <p className="text-gray-500 text-xs text-center mt-4">
                    I'll get back to you within 24 hours. Your information is kept private.
                  </p>
                </div>
              </div>
            </motion.form>
          </motion.div>
        </div>

        {/* Map or additional info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
            <Globe className="w-4 h-4 text-emerald-400" />
            <span className="text-gray-400 text-sm">
              Available for freelance work • Response time: &lt; 24h
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Toast notification component (add this to your main app)
const toast = {
  success: (message, options) => {
    console.log('Toast:', message, options);
    // Implement your toast notification here
    // You can use a library like react-hot-toast or sonner
  },
};