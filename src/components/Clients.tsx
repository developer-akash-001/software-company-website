import { motion } from "framer-motion";

const clients = [
  "TechCorp",
  "StartUpX",
  "NextGen",
  "DigitalPro",
  "Cloudify",
  "AI Labs",
  "SoftEdge",
  "CodeCraft",
];

const Clients = () => {
  return (
    <section
      id="clients"
      className="mt-28 px-6 md:px-12 py-20 bg-gradient-to-b from-black to-[#0a0a0a] text-white text-center scroll-mt-28"
    >
      {/* 🔥 Title */}
      <h2 className="text-3xl md:text-4xl mb-14 bg-gradient-to-r from-purple-400 via-pink-500 to-blue-400 text-transparent bg-clip-text font-bold">
        Clients
      </h2>

      {/* 🔥 Grid (modern layout) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {clients.map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.12, rotate: 1 }}
            transition={{ delay: i * 0.05 }}
            className="group relative p-6 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 
                       hover:border-purple-500/40 hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] 
                       transition duration-300 cursor-pointer"
          >
            {/* glow effect */}
            <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition bg-gradient-to-r from-purple-500/10 to-pink-500/10 blur-xl"></div>

            <span className="relative text-gray-300 font-medium text-lg group-hover:text-white transition">
              {c}
            </span>
          </motion.div>
        ))}
      </div>

      {/* 🔥 Bottom */}
      <p className="mt-16 text-gray-400 text-sm">
        Trusted by 100+ global companies 🌍
      </p>
    </section>
  );
};

export default Clients;