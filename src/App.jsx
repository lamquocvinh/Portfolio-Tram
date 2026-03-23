import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import hinhCv from './assets/hinh-CV.jpg';
import CV from './assets/Lâm_Quốc_Vinh_CV.pdf';
import fptLogo from './assets/logo_FPT-removebg-preview.png';
import { useReducedMotion } from "framer-motion";
import {
  SiReact,
  SiHtml5,
  SiCss3,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiTailwindcss,
  SiRedux,
  SiSocketdotio,
  SiVercel,
  SiGithub,
  SiFigma,
  SiPostman,
  SiMongodb,
  SiAntdesign,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";

export default function Portfolio() {

  const prefersReducedMotion = useReducedMotion();

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px)");

    const update = () => setIsMobile(media.matches);
    update();

    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);


  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [typedText, setTypedText] = useState("");
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const { scrollY } = useScroll();
  const blob1YTransform = useTransform(scrollY, [0, 1000], [0, 200]);
  const blob2YTransform = useTransform(scrollY, [0, 1000], [0, -150]);
  const headerOpacity = useTransform(scrollY, [0, 300], [1, 0.8]);
  const headerScale = useTransform(scrollY, [0, 300], [1, 0.95]);

  const blob1Y = (isMobile || prefersReducedMotion) ? 0 : blob1YTransform;
  const blob2Y = (isMobile || prefersReducedMotion) ? 0 : blob2YTransform;

  const phrases = ["Web development", "Software engineer", "Eager to learn"];

  useEffect(() => {
    if (isMobile || prefersReducedMotion) return;

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isMobile, prefersReducedMotion]);


  useEffect(() => {

    if (isMobile || prefersReducedMotion) {
      setTypedText(phrases[0]);
      return;
    }

    const currentPhrase = phrases[currentPhraseIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    const pauseTime = isDeleting ? 500 : 2000;

    const timer = setTimeout(() => {
      if (!isDeleting && typedText === currentPhrase) {
        setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && typedText === "") {
        setIsDeleting(false);
        setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
      } else {
        setTypedText(
          isDeleting
            ? currentPhrase.substring(0, typedText.length - 1)
            : currentPhrase.substring(0, typedText.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, currentPhraseIndex, isMobile, prefersReducedMotion]);

  const fadeUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const skills = [
    { name: "HTML", icon: SiHtml5, color: "text-orange-500" },
    { name: "CSS", icon: SiCss3, color: "text-blue-500" },
    { name: "React.js", icon: SiReact, color: "text-cyan-500" },
    { name: "React Native", icon: TbBrandReactNative, color: "text-cyan-400" },
    { name: "TypeScript", icon: SiTypescript, color: "text-blue-600" },
    { name: "Node.js", icon: SiNodedotjs, color: "text-green-600" },
    { name: "Express", icon: SiExpress, color: "text-gray-700" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "text-blue-500" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-sky-500" },
    { name: "RTK Query", icon: SiRedux, color: "text-purple-600" },
    { name: "Socket.io", icon: SiSocketdotio, color: "text-gray-800" },
    { name: "Vercel", icon: SiVercel, color: "text-gray-800" },
    { name: "Git & GitHub", icon: SiGithub, color: "text-gray-800" },
    { name: "Figma", icon: SiFigma, color: "text-pink-500" },
    { name: "Postman", icon: SiPostman, color: "text-orange-500" },
    { name: "MongoDB", icon: SiMongodb, color: "text-green-600" },
    { name: "Antd", icon: SiAntdesign, color: "text-blue-600" },

  ];


  return (
    <div className="relative min-h-screen overflow-hidden bg-white text-gray-900">

      {/* Premium animated background */}
      <div className="fixed inset-0 -z-20">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 via-white to-blue-50" />

        {/* Animated mesh gradient */}
        <motion.div
          className="absolute inset-0 opacity-40"
          style={{
            background: "radial-gradient(circle at 20% 50%, rgba(6,182,212,0.2) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(59,130,246,0.2) 0%, transparent 50%), radial-gradient(circle at 40% 20%, rgba(14,165,233,0.15) 0%, transparent 50%)",
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Floating orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)",
            filter: "blur(60px)",
            x: mousePosition.x / 20,
            y: blob1Y,
          }}
          transition={{ type: "spring", stiffness: 50, damping: 30 }}
        />
        <motion.div
          className="absolute top-1/2 right-1/4 w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)",
            filter: "blur(60px)",
            x: -mousePosition.x / 30,
            y: blob2Y,
          }}
          transition={{ type: "spring", stiffness: 50, damping: 30 }}
        />

        {/* Noise texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
          }}
        />
      </div>


      {/* Content */}
      <div className="relative">
        {/* Premium Header with glass morphism */}
        <motion.header
          className="sticky top-0 z-50 backdrop-blur-xl bg-gradient-to-r from-cyan-600/95 via-blue-600/95 to-teal-600/95 border-b border-white/20 py-10"
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ opacity: headerOpacity, scale: headerScale }}
        >
          {/* Animated shine effect */}
          <motion.div
            className="absolute inset-0 opacity-30"
            animate={{
              backgroundPosition: ["0% 0%", "200% 0%"],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            style={{
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
              backgroundSize: "200% 100%",
            }}
          />

          <div className="relative max-w-7xl mx-auto px-6 md:px-20 lg:px-24 py-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              {/* Logo/Name with 3D effect */}
              <motion.div
                className="relative"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <motion.h1
                  className="text-[4rem] md:text-[4rem] font-bold text-white relative"
                  style={{
                    textShadow: "0 2px 10px rgba(0,0,0,0.1), 0 0 30px rgba(255,255,255,0.3)",
                  }}
                >
                  <span className="relative inline-block">
                    Trần Mai Ngọc Trâm
                    <motion.span
                      className="absolute -inset-1 bg-white/10 rounded-lg -z-10 blur-xl"
                      animate={{
                        opacity: [0.5, 0.8, 0.5],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </span>
                </motion.h1>
              </motion.div>

              {/* Navigation with hover effects */}
              <motion.nav
                className="flex gap-8 text-lg mt-6"
                variants={staggerContainer}
                initial="initial"
                animate="animate"
              >
                {["Education", "Projects", "Skills", "Contact"].map((item, i) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="relative text-white/90 hover:text-white transition-colors duration-300 font-medium group"
                    variants={fadeUp}
                    custom={i}
                  >
                    <span className="relative z-10">{item}</span>
                    {/* Underline animation */}
                    <motion.span
                      className="absolute -bottom-1 left-0 h-0.5 bg-white rounded-full"
                      initial={{ width: 0 }}
                      whileHover={{ width: "100%" }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                    {/* Glow effect on hover */}
                    <motion.span
                      className="absolute inset-0 bg-white/10 rounded-lg -z-10 blur-lg"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileHover={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.a>
                ))}
              </motion.nav>
            </div>
          </div>
        </motion.header>

        <div className="px-6 md:px-20 lg:px-24 pb-4 py-12 max-w-7xl mx-auto">

          {/* Hero Section with 3D depth */}
          <motion.section
            className="mb-32 mt-1"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="max-w-3xl flex-1">
                {/* Eyebrow text */}
                <motion.div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-100 to-blue-100 border border-cyan-200 mb-6"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <motion.div
                    className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [1, 0.8, 1],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <span className="text-sm font-medium bg-gradient-to-r from-cyan-700 to-blue-700 bg-clip-text text-transparent">
                    Available for opportunities
                  </span>
                </motion.div>

                {/* Main headline with gradient */}
                <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                  <motion.span
                    className="inline-block"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                  >
                    Building digital
                  </motion.span>
                  <br />
                  <motion.span
                    className="inline-block bg-gradient-to-r from-cyan-600 via-blue-600 to-teal-600 bg-clip-text text-transparent relative"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    style={{
                      textShadow: "0 0 40px rgba(6,182,212,0.3)",
                    }}
                  >
                    experiences
                    <motion.span
                      className="absolute -inset-2 bg-gradient-to-r from-cyan-200/20 to-blue-200/20 rounded-2xl -z-10 blur-2xl"
                      animate={{
                        opacity: [0.3, 0.6, 0.3],
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                  </motion.span>
                  <br />
                  <motion.span
                    className="inline-block"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                  >
                    that matter
                  </motion.span>
                </h2>

                {/* Typing animation with enhanced styling */}
                <div className="text-3xl md:text-4xl font-semibold mb-10 h-16 flex items-center">
                  <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-teal-600 bg-clip-text text-transparent pb-1 relative">
                    {typedText}
                    <motion.span
                      className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.8, delay: 0.8 }}
                    />
                  </span>
                  {!isMobile && !prefersReducedMotion && (
                    <motion.span
                      className="inline-block w-1 h-10 bg-gradient-to-b from-cyan-600 to-blue-600 ml-1 rounded-full"
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    />
                  )}
                </div>

                {/* Description with glass card */}
                <motion.div
                  className="relative p-6 rounded-2xl backdrop-blur-sm bg-white/60 border border-gray-200/50 shadow-xl mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.9 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-50/50 to-blue-50/50 rounded-2xl" />
                  <p className="relative text-lg text-gray-700 leading-relaxed">
                    Frontend Developer with expertise in building scalable web applications.
                    Strong background in frontend architecture, backend integration, and
                    system design. Team Lead with experience guiding developers and
                    designing application flows.
                  </p>
                </motion.div>

                {/* CTA Buttons with premium styling */}
                <motion.div
                  className="flex flex-wrap gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1 }}
                >
                  <motion.a
                    href="#projects"
                    className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold overflow-hidden"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <motion.span
                      className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "0%" }}
                      transition={{ duration: 0.3 }}
                    />
                    <span className="relative flex items-center gap-2">
                      View My Work
                      <motion.svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </motion.svg>
                    </span>
                    <div className="absolute inset-0 rounded-xl shadow-lg shadow-cyan-500/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.a>

                  <motion.a
                    href="#contact"
                    className="group relative px-8 py-4 rounded-xl border-2 border-gray-300 text-gray-700 font-semibold overflow-hidden backdrop-blur-sm"
                    whileHover={{ scale: 1.05, y: -2, borderColor: "rgba(6,182,212,0.5)" }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <motion.span
                      className="absolute inset-0 bg-gradient-to-r from-cyan-50 to-blue-50"
                      initial={{ y: "100%" }}
                      whileHover={{ y: "0%" }}
                      transition={{ duration: 0.3 }}
                    />
                    <span className="relative">Get In Touch</span>
                  </motion.a>
                </motion.div>
              </div>

              {/* Profile Image with premium 3D effect */}
              <motion.div
                className="relative flex-shrink-0"
                initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
                style={{ perspective: "1000px" }}
              >
                {/* 3D card wrapper */}
                <motion.div
                  className="relative"
                  whileHover={{ rotateY: 5, rotateX: 5 }}
                  transition={{ duration: 0.5 }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Animated ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: "conic-gradient(from 0deg, #06b6d4, #3b82f6, #06b6d4)",
                      padding: "4px",
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  >
                    <div className="w-full h-full rounded-full bg-white" />
                  </motion.div>

                  {/* Image container with glass effect */}
                  <motion.div
                    className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-white shadow-2xl"
                    style={{
                      boxShadow: "0 25px 50px -12px rgba(6,182,212,0.25), 0 0 0 1px rgba(6,182,212,0.1)",
                    }}
                  >
                    <img
                      src={hinhCv}
                      alt="Profile"
                      className="w-full h-full object-cover object-[50%_35%]"
                    />
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-cyan-600/20 via-transparent to-transparent" />
                  </motion.div>

                  {/* Floating decorative elements */}
                  <motion.div
                    className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full opacity-20 blur-3xl"
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                    style={{ transform: "translateZ(50px)" }}
                  />
                  <motion.div
                    className="absolute -bottom-6 -left-6 w-40 h-40 bg-gradient-to-br from-blue-400 to-teal-500 rounded-full opacity-20 blur-3xl"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.2, 0.3, 0.2],
                    }}
                    transition={{ duration: 5, repeat: Infinity }}
                    style={{ transform: "translateZ(30px)" }}
                  />

                  {/* Stats badges */}
                  <motion.div
                    className="absolute -right-4 top-1/4 backdrop-blur-xl bg-white/90 px-4 py-3 rounded-2xl shadow-xl border border-cyan-100"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 1.2 }}
                    whileHover={{ scale: 1.1, rotate: 2 }}
                  >
                    <div className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                      3.0
                    </div>
                    <div className="text-xs text-gray-600">GPA</div>
                  </motion.div>

                  <motion.div
                    className="absolute -left-4 top-1/2 backdrop-blur-xl bg-white/90 px-4 py-3 rounded-2xl shadow-xl border border-blue-100"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 1.4 }}
                    whileHover={{ scale: 1.1, rotate: -2 }}
                  >
                    <div className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                      4+
                    </div>
                    <div className="text-xs text-gray-600">Projects</div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </motion.section>

          {/* Education Section with premium card */}
          <motion.section
            id="education"
            className="mb-32"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2
              className="text-5xl font-bold mb-16 flex items-center gap-4"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <motion.span
                className="w-16 h-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              />
              <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Education
              </span>
            </motion.h2>

            <motion.div
              className="relative group max-w-4xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Glass morphism card */}
              <motion.div
                className="relative p-10 rounded-3xl backdrop-blur-xl bg-white/80 border border-gray-200/50 shadow-2xl overflow-hidden"
                whileHover={{ y: -8, boxShadow: "0 30px 60px -15px rgba(6,182,212,0.3)" }}
                transition={{ duration: 0.4 }}
              >
                {/* Animated gradient background */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: "radial-gradient(circle at 50% 0%, rgba(6,182,212,0.08) 0%, transparent 60%)",
                  }}
                />

                {/* Shine effect */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100"
                  animate={{
                    backgroundPosition: ["0% 0%", "200% 0%"],
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  style={{
                    background: "linear-gradient(90deg, transparent, rgba(6,182,212,0.1), transparent)",
                    backgroundSize: "200% 100%",
                  }}
                />

                <div className="relative">
                  <div className="flex items-start gap-6 mb-8">
                    {/* Logo with 3D effect */}
                    <motion.div
                      className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center border border-blue-100 shadow-lg overflow-hidden"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-400/20"
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.3, 0.6, 0.3],
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                      />
                      <img
                        src={fptLogo}
                        alt="FPT University"
                        className="relative w-12 h-12 object-contain"
                      />
                    </motion.div>

                    <div className="flex-1">
                      <h3 className="text-3xl font-bold text-gray-900 mb-2">FPT University</h3>
                      <p className="text-xl text-gray-600 mb-4">Bachelor of Software Engineering</p>

                      {/* Badges */}
                      <div className="flex flex-wrap gap-3">
                        <motion.span
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 text-blue-700 font-medium shadow-sm"
                          whileHover={{ scale: 1.05, y: -2 }}
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                          </svg>
                          GPA: 3.0 / 4.0
                        </motion.span>
                      </div>
                    </div>
                  </div>

                  {/* Description with enhanced typography */}
                  <p className="text-lg text-gray-700 leading-relaxed mb-8 pl-2 border-l-4 border-cyan-400">
                    Studying at FPT University, a leading institution in technology education in Vietnam.
                    Currently pursuing a degree in Software Engineering with a focus on web development
                    and modern software solutions.
                  </p>

                  {/* Action buttons */}
                  <div className="flex flex-wrap gap-4">
                    <motion.a
                      href={CV}
                      download
                      className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold overflow-hidden shadow-lg"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <motion.span
                        className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500"
                        initial={{ x: "-100%" }}
                        whileHover={{ x: "0%" }}
                        transition={{ duration: 0.3 }}
                      />
                      <span className="relative flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        Download CV
                      </span>
                      <motion.div
                        className="absolute inset-0 rounded-xl shadow-xl shadow-cyan-500/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                    </motion.a>

                    <motion.a
                      href="#projects"
                      className="group relative px-8 py-4 rounded-xl border-2 border-gray-300 text-gray-700 font-semibold overflow-hidden backdrop-blur-sm"
                      whileHover={{ scale: 1.05, y: -2, borderColor: "rgba(6,182,212,0.5)" }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <motion.span
                        className="absolute inset-0 bg-gradient-to-r from-cyan-50 to-blue-50"
                        initial={{ y: "100%" }}
                        whileHover={{ y: "0%" }}
                        transition={{ duration: 0.3 }}
                      />
                      <span className="relative flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                        </svg>
                        View Projects
                      </span>
                    </motion.a>
                  </div>
                </div>
              </motion.div>

              {/* Decorative elements */}
              <motion.div
                className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full opacity-10 blur-2xl -z-10"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.1, 0.2, 0.1],
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <motion.div
                className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-blue-400 to-teal-500 rounded-full opacity-10 blur-2xl -z-10"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.1, 0.15, 0.1],
                }}
                transition={{ duration: 5, repeat: Infinity }}
              />
            </motion.div>
          </motion.section>

          {/* Projects with masonry layout effect */}
          <section id="projects" className="mb-32">
            <motion.h2
              className="text-5xl font-bold mb-16 flex items-center gap-4"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <motion.span
                className="w-16 h-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              />
              <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Featured Projects
              </span>
            </motion.h2>

            <motion.div
              className="grid md:grid-cols-2 gap-8"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-100px" }}
            >
              {[
                {
                  title: "Contract Management System (CoMS)",
                  desc: "A corporate contract management system developed for Hisoft, featuring digital approval workflows, real-time notifications, and integrated digital signatures to streamline enterprise contract operations.",
                  tech: ["React", "Tailwind CSS", "RTK Query", "Socket.io", "REST API", "React Native"],
                  gradient: "from-cyan-500 to-blue-500",
                  bgGradient: "from-cyan-50 to-blue-50",
                  github: ""
                },
                {
                  title: "Travel Booking Platform",
                  desc: "Online hotel booking platform with multi-role access, payment integration, and optimized performance.",
                  tech: ["React", "Tailwind CSS", "REST API", "PayOS"],
                  gradient: "from-blue-500 to-indigo-500",
                  bgGradient: "from-blue-50 to-indigo-50",
                  github: "https://github.com/lamquocvinh/travelbooking"
                },
                {
                  title: "School Medical Management System",
                  desc: "Web-based system for managing student health records, vaccinations, and medical workflows with role-based access control.",
                  tech: ["React", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
                  gradient: "from-teal-500 to-cyan-500",
                  bgGradient: "from-teal-50 to-cyan-50",
                  github: "https://github.com/lamquocvinh/Health_management_FE"
                },
                {
                  title: "History Course Web Application",
                  desc: "E-learning platform for Vietnamese history courses with chapter-based roadmap, interactive lessons, and quiz assessments after each video lesson.",
                  tech: ["React", "Tailwind CSS", "REST API"],
                  gradient: "from-indigo-500 to-purple-500",
                  bgGradient: "from-indigo-50 to-purple-50",
                  github: "https://github.com/lamquocvinh/History_education_FE"
                },
              ].map((project, index) => (
                <motion.div
                  key={project.title}
                  className="group relative"
                  variants={fadeUp}
                  custom={index}
                  whileHover={{ y: -12 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Premium card */}
                  <div className="relative h-full p-8 rounded-3xl backdrop-blur-xl bg-white/80 border border-gray-200/50 shadow-xl overflow-hidden">
                    {/* Gradient background on hover */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${project.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                    />

                    {/* Animated border */}
                    <motion.div
                      className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                      style={{
                        background: `linear-gradient(135deg, transparent 0%, rgba(6,182,212,0.1) 50%, transparent 100%)`,
                      }}
                    />

                    {/* Content */}
                    <div className="relative z-10">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-6">
                        <div className="flex-1">
                          {/* Project number badge */}
                          <motion.div
                            className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-cyan-100 to-blue-100 text-cyan-700 text-sm font-semibold mb-3"
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                          >
                            0{index + 1}
                          </motion.div>
                          <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-cyan-700 transition-colors duration-300">
                            {project.title}
                          </h3>
                        </div>

                        {/* Arrow icon */}
                        <motion.div
                          className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-50 to-blue-50 flex items-center justify-center border border-cyan-100 group-hover:border-cyan-300 transition-colors duration-300"
                          whileHover={{ scale: 1.1, rotate: 45 }}
                          transition={{ duration: 0.3 }}
                        >
                          <svg
                            className="w-6 h-6 text-cyan-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M7 17L17 7M17 7H7M17 7V17"
                            />
                          </svg>
                        </motion.div>
                      </div>

                      {/* Description */}
                      <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3 group-hover:text-gray-700 transition-colors duration-300">
                        {project.desc}
                      </p>

                      {/* Tech stack */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((tech, i) => (
                          <motion.span
                            key={tech}
                            className="px-4 py-2 text-sm rounded-full bg-white/80 border border-gray-200 text-gray-700 font-medium backdrop-blur-sm"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05 }}
                            whileHover={{
                              scale: 1.1,
                              backgroundColor: "rgba(224,242,254,0.9)",
                              borderColor: "rgba(6,182,212,0.5)",
                              y: -2,
                            }}
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>

                      {/* GitHub link */}
                      {project.github && (
                        <motion.a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-gray-900 to-gray-800 text-white font-medium shadow-lg"
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 .5C5.73.5.5 5.74.5 12.02c0 5.1 3.29 9.43 7.86 10.96.58.1.79-.25.79-.56v-2.05c-3.2.7-3.88-1.55-3.88-1.55-.53-1.36-1.3-1.72-1.3-1.72-1.06-.73.08-.72.08-.72 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.76.4-1.27.73-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.07 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.6.23 2.78.11 3.07.74.81 1.18 1.84 1.18 3.1 0 4.43-2.68 5.41-5.24 5.69.41.35.77 1.05.77 2.12v3.15c0 .31.21.67.8.56a11.52 11.52 0 0 0 7.86-10.96C23.5 5.74 18.27.5 12 .5z" />
                          </svg>
                          View Code
                          <motion.svg
                            className="w-4 h-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            animate={{ x: [0, 4, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </motion.svg>
                        </motion.a>
                      )}
                    </div>

                    {/* Gradient overlay on hover */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`}
                    />
                  </div>

                  {/* Glow effect */}
                  <motion.div
                    className="absolute -inset-0.5 rounded-3xl bg-gradient-to-br from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-20 blur-xl -z-10 transition-opacity duration-500"
                  />
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* Skills with 3D cards */}
          <section id="skills" className="mb-32">
            <motion.h2
              className="text-5xl font-bold mb-16 flex items-center gap-4"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <motion.span
                className="w-16 h-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              />
              <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Skills & Technologies
              </span>
            </motion.h2>

            <motion.div
              className="flex flex-wrap gap-4"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-100px" }}
            >
              {skills.map((skill, index) => {
                const Icon = skill.icon;

                return (
                  <motion.div
                    key={skill.name}
                    className="group relative"
                    variants={{
                      initial: { opacity: 0, scale: 0.8, y: 20 },
                      animate: { opacity: 1, scale: 1, y: 0 },
                    }}
                    custom={index}
                    whileHover={{ scale: 1.1, y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Card with glass effect */}
                    <div className="relative flex items-center gap-3 px-6 py-4 rounded-2xl backdrop-blur-xl bg-white/80 border border-gray-200/50 shadow-lg overflow-hidden">
                      {/* Gradient background on hover */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-cyan-50 to-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />

                      {/* Icon with glow */}
                      <motion.div
                        className="relative z-10"
                        whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        <Icon className={`text-2xl ${skill.color} drop-shadow-lg`} />
                        {/* Icon glow */}
                        <motion.div
                          className={`absolute inset-0 ${skill.color} opacity-0 group-hover:opacity-50 blur-lg -z-10`}
                          initial={{ scale: 0 }}
                          whileHover={{ scale: 2 }}
                          transition={{ duration: 0.3 }}
                        />
                      </motion.div>

                      {/* Text */}
                      <span className="relative z-10 font-semibold text-gray-800 group-hover:text-gray-900 transition-colors duration-300">
                        {skill.name}
                      </span>

                      {/* Border glow on hover */}
                      <motion.div
                        className="absolute inset-0 rounded-2xl border-2 border-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                    </div>

                    {/* Shadow glow */}
                    <motion.div
                      className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl opacity-0 group-hover:opacity-30 blur-xl -z-10 transition-opacity duration-300"
                    />
                  </motion.div>
                );
              })}
            </motion.div>
          </section>

          {/* Contact with premium styling */}
          <motion.section
            id="contact"
            className="mb-32"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2
              className="text-5xl font-bold mb-16 flex items-center gap-4"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <motion.span
                className="w-16 h-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              />
              <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Get In Touch
              </span>
            </motion.h2>

            <div className="max-w-3xl">
              {/* Description card */}
              <motion.div
                className="relative p-8 rounded-3xl backdrop-blur-xl bg-white/80 border border-gray-200/50 shadow-xl mb-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-50/50 to-blue-50/50 rounded-3xl" />
                <p className="relative text-xl text-gray-700 leading-relaxed">
                  I'm always open to discussing new projects, creative ideas, or opportunities
                  to be part of your vision. Let's build something amazing together!
                </p>
              </motion.div>

              {/* Contact links */}
              <div className="space-y-4">
                <motion.a
                  href="mailto:lamvinh940@gmail.com"
                  className="group relative flex items-center gap-4 p-6 rounded-2xl backdrop-blur-xl bg-white/80 border border-gray-200/50 shadow-lg overflow-hidden"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  whileHover={{ x: 10, scale: 1.02 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-cyan-50 to-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />

                  <motion.div
                    className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </motion.div>

                  <div className="relative flex-1">
                    <div className="text-sm text-gray-500 mb-1">Email</div>
                    <div className="text-lg font-semibold text-gray-900">lamvinh940@gmail.com</div>
                  </div>

                  <motion.svg
                    className="relative w-6 h-6 text-gray-400 group-hover:text-cyan-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </motion.svg>

                  <motion.div
                    className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl -z-10 transition-opacity duration-300"
                  />
                </motion.a>

                <motion.a
                  href="https://github.com/lamquocvinh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex items-center gap-4 p-6 rounded-2xl backdrop-blur-xl bg-white/80 border border-gray-200/50 shadow-lg overflow-hidden"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  whileHover={{ x: 10, scale: 1.02 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-gray-50 to-gray-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />

                  <motion.div
                    className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center shadow-lg"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                  </motion.div>

                  <div className="relative flex-1">
                    <div className="text-sm text-gray-500 mb-1">GitHub</div>
                    <div className="text-lg font-semibold text-gray-900">github.com/lamquocvinh</div>
                  </div>

                  <motion.svg
                    className="relative w-6 h-6 text-gray-400 group-hover:text-gray-900"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </motion.svg>

                  <motion.div
                    className="absolute -inset-1 bg-gradient-to-r from-gray-400 to-gray-600 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl -z-10 transition-opacity duration-300"
                  />
                </motion.a>
              </div>
            </div>
          </motion.section>

          {/* Premium Footer */}
          <motion.footer
            className="relative text-center py-2 border-t border-gray-200"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-cyan-50/30 to-transparent"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            />

            <div className="relative">
              <motion.p
                className="text-gray-600 text-lg mb-4"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                © 2025 Lam Quoc Vinh
              </motion.p>
              <motion.p
                className="text-gray-500"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                Crafted with passion and code ✨
              </motion.p>
            </div>
          </motion.footer>

        </div>
      </div>
    </div>
  );
}