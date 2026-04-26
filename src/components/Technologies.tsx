import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaJava,
} from "react-icons/fa";
import {
  SiExpress,
  SiMongodb,
  SiMysql,
  SiSpringboot,
} from "react-icons/si";

const techs = [
  { name: "React", icon: <FaReact /> },
  { name: "React Native", icon: <FaReact /> },
  { name: "Node.js", icon: <FaNodeJs /> },
  { name: "Express", icon: <SiExpress /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "Java", icon: <FaJava /> },
  { name: "Spring Boot", icon: <SiSpringboot /> },
  { name: "MySQL", icon: <SiMysql /> },
];

const Technologies = () => {
  return (
    <section className="mt-28 py-20 px-6 bg-black text-white text-center">

      {/* 🔥 Title */}
      <h2 className="text-3xl md:text-4xl font-bold mb-4 
      bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
        Our Technologies
      </h2>

      {/* 🔥 Description */}
      <p className="text-gray-400 max-w-2xl mx-auto mb-12">
        We use modern and secure technologies to build high-performance software solutions.
      </p>

      {/* 💎 Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 max-w-5xl mx-auto">

        {techs.map((tech, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.15, rotate: 5 }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl 
            border border-white/10 flex flex-col items-center gap-3
            shadow-lg hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] 
            transition cursor-pointer"
          >
            {/* 🔥 Icon */}
            <div className="text-4xl text-purple-400 animate-pulse">
              {tech.icon}
            </div>

            {/* 📝 Name */}
            <span className="text-gray-300">{tech.name}</span>
          </motion.div>
        ))}

      </div>

    </section>
  );
};

export default Technologies;