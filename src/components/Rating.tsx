import { motion } from "framer-motion";

const clients = [
  { name: "TechCorp", rating: 5 },
  { name: "StartUpX", rating: 4 },
  { name: "NextGen", rating: 5 },
  { name: "DigitalPro", rating: 4 },
  { name: "Cloudify", rating: 5 },
  { name: "AI Labs", rating: 5 },
];

const Rating = () => {
  return (
    <section className="py-20 bg-black text-white text-center">

      {/* 🔥 Title */}
      <h2 className="text-4xl mb-12 bg-gradient-to-r from-yellow-400 to-orange-500 text-transparent bg-clip-text font-bold">
        Client Ratings ⭐
      </h2>

      {/* 🔥 Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 px-6 md:px-12">

        {clients.map((client, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 
                       hover:shadow-[0_0_25px_rgba(255,215,0,0.4)] transition"
          >
            {/* Company Name */}
            <h3 className="text-lg font-semibold text-purple-400">
              {client.name}
            </h3>

            {/* ⭐ Stars */}
            <div className="mt-3 text-yellow-400 text-xl">
              {"⭐".repeat(client.rating)}
              {"☆".repeat(5 - client.rating)}
            </div>

            {/* Text */}
            <p className="text-gray-400 text-sm mt-2">
              Client satisfaction rating
            </p>
          </motion.div>
        ))}

      </div>

    </section>
  );
};

export default Rating;