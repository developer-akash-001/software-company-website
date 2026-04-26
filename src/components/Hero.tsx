import { motion } from "framer-motion";
import MagicRings from "./MagicRings";

const Hero = () => {
  return (
    <section
    id="home"
    className="relative h-screen flex items-center justify-center text-white overflow-hidden"
  >

      {/* 🔥 Magic Rings Animated Background */}
      <div className="absolute inset-0 z-0">
        <MagicRings
          color="#9333ea"
          colorTwo="#06b6d4"
          speed={1}
        />
      </div>

      {/* 🌌 Dark overlay (glossy effect) */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-0"></div>

      {/* 🌟 Content */}
      <div className="relative z-10 text-center max-w-xl px-4">

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-blue-400 text-transparent bg-clip-text"
        >
          Build Smart Software 🚀
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-300 mt-4 text-sm md:text-lg"
        >
          High performance digital solutions for modern businesses
        </motion.p>

        {/* 🚀 CTA Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          className="mt-6 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg"
        >
          Get Started
        </motion.button>

      </div>
    </section>
  );
};

export default Hero;