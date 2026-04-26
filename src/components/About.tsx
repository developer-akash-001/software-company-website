import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 text-white bg-black">

      {/* 🔥 Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 blur-3xl"></div>

      <div className="relative max-w-5xl mx-auto text-center">

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text"
        >
          About Our Company
        </motion.h2>

        {/* Subtitle */}
        <p className="mt-6 text-gray-300 text-lg md:text-xl leading-relaxed">
          We are a modern software development company focused on building
          high-performance digital products for startups and enterprises.
        </p>

        {/* Description */}
        <p className="mt-6 text-gray-400 text-sm md:text-base leading-relaxed">
          Our team specializes in web development, mobile applications, AI solutions,
          SaaS platforms, and cloud-based systems. We combine innovation, clean design,
          and scalable architecture to deliver world-class digital experiences.
        </p>

        {/* Highlight Box */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="mt-10 p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xl"
        >
          <p className="text-gray-300">
            🚀 We believe in innovation, performance, and exceptional user experience.
            Our mission is to transform ideas into powerful digital solutions.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default About;