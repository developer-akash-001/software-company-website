import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="relative bg-black text-white pt-16 pb-8 px-6 md:px-12 border-t border-white/10">

      {/* 🔥 Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 blur-3xl"></div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">

        {/* Company Name */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text"
        >
          Maan Software pvt ltd
        </motion.h2>

        {/* Tagline */}
        <p className="text-gray-400 mt-3 text-sm md:text-base">
          Building smart software solutions for modern businesses 🚀
        </p>

        {/* Links */}
        <div className="flex justify-center gap-6 mt-6 text-gray-400 text-sm">
          <a href="#home" className="hover:text-purple-400 transition">Home</a>
          <a href="#services" className="hover:text-purple-400 transition">Services</a>
          <a href="#clients" className="hover:text-purple-400 transition">Clients</a>
          <a href="#contact" className="hover:text-purple-400 transition">Contact</a>
        </div>

        {/* Divider */}
        <div className="my-6 border-t border-white/10"></div>

        {/* Bottom Text */}
        <p className="text-gray-500 text-xs">
          © 2026 Welcome to Maan Software pvt ltd. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;