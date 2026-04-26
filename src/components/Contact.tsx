import { motion } from "framer-motion";

const Contact = () => {
  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="relative py-20 px-6 text-white flex justify-center items-center"
    >
      
      {/* 🔥 Glow Background */}
      <div className="absolute w-[400px] h-[400px] bg-purple-600/20 blur-3xl rounded-full top-10 left-10"></div>
      <div className="absolute w-[400px] h-[400px] bg-pink-500/20 blur-3xl rounded-full bottom-10 right-10"></div>

      {/* 💎 Glass Card */}
      <div className="relative z-10 w-full max-w-xl p-8 rounded-2xl 
                      bg-white/5 backdrop-blur-xl border border-white/10 
                      shadow-[0_0_40px_rgba(168,85,247,0.2)]">

        {/* Title */}
        <h2 className="text-3xl md:text-4xl mb-6 text-center 
                       bg-gradient-to-r from-purple-400 to-pink-500 
                       text-transparent bg-clip-text font-bold">
          Get In Touch 🚀
        </h2>

        {/* Inputs */}
        <div className="space-y-4">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg bg-black/40 border border-white/10 
                       focus:border-purple-500 outline-none transition"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg bg-black/40 border border-white/10 
                       focus:border-purple-500 outline-none transition"
          />

          <textarea
            rows={4}
            placeholder="Your Message"
            className="w-full p-3 rounded-lg bg-black/40 border border-white/10 
                       focus:border-purple-500 outline-none transition"
          ></textarea>

        </div>

        {/* Button */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="w-full mt-6 py-3 rounded-lg 
                     bg-gradient-to-r from-purple-500 to-pink-500 
                     shadow-lg hover:shadow-purple-500/40 transition font-semibold"
        >
          Send Message ✉️
        </motion.button>

        {/* Bottom text */}
        <p className="text-center text-gray-400 text-sm mt-4">
          We usually reply within 24 hours ⚡
        </p>

      </div>
    </motion.section>
  );
};

export default Contact;