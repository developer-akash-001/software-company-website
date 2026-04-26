import { motion } from "framer-motion";

const companies = [
  "TechCorp",
  "StartUpX",
  "NextGen",
  "DigitalPro",
  "Cloudify",
  "AI Labs",
  "SoftEdge",
  "CodeCraft",
  "DataNest",
  "InnoTech",
];

const LogoSlider = () => {
  return (
    <section className="py-16 bg-black overflow-hidden border-t border-white/10">

      {/* Title */}
      <h2 className="text-center text-xl md:text-2xl text-gray-400 mb-10">
        Trusted by leading companies
      </h2>

      {/* Slider */}
      <div className="relative w-full overflow-hidden">

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 15,
            ease: "linear",
          }}
          className="flex gap-10 whitespace-nowrap"
        >
          {[...companies, ...companies].map((c, i) => (
            <div
              key={i}
              className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-gray-300 
                         hover:text-white hover:border-purple-500 transition"
            >
              {c}
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default LogoSlider;