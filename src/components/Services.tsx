import { motion } from "framer-motion";
import img1 from "../assets/img1.png"; 
import img2 from "../assets/img2.jpg"; 
import img3 from "../assets/img3.jpg"; 
import img4 from "../assets/img4.jpeg"; 
import img5 from "../assets/img5.avif"; 
import img6 from "../assets/img6.jpg"; 
import img7 from "../assets/img7.webp"; 
import img8 from "../assets/img8.webp"; 
import img9 from "../assets/img9.webp"; 

const services = [
  { title: "Web Development", desc: "Modern responsive websites using React & Next.js", img: img8 },
  { title: "Mobile App Development", desc: "Android & iOS apps with high performance", img: img6 },
  { title: "AI & Machine Learning", desc: "Smart AI systems, automation & data models", img: img5 },
  { title: "SaaS Development", desc: "Build scalable SaaS platforms for business", img: img7 },
  { title: "Cloud Solutions", desc: "AWS, Azure & cloud infrastructure setup", img: img2 },
  { title: "Cyber Security", desc: "Protect systems with advanced security solutions", img: img3 },
  { title: "UI/UX Design", desc: "Modern, user-friendly interface design", img: img9 },
  { title: "DevOps", desc: "CI/CD, automation & deployment pipelines", img: img4 },
  { title: "API Development", desc: "Secure & scalable REST/GraphQL APIs", img: img1 },
];

const Services = () => {
  return (
    <section
      id="services"
      className="mt-24 px-6 md:px-12 bg-black text-white"
    >
      
      {/* 🔥 Title */}
      <h2 className="text-3xl md:text-4xl text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text font-bold">
        Our Services
      </h2>

      {/* 🔥 Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group bg-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 shadow-lg hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] transition"
          >
            {/* Image */}
            <div className="h-44 overflow-hidden relative">
              <img
                src={service.img}
                alt={service.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />
              {/* overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition"></div>
            </div>

            {/* Content */}
            <div className="p-5">
              <h3 className="text-lg font-semibold text-purple-400">
                {service.title}
              </h3>

              <p className="text-gray-400 mt-2 text-sm">
                {service.desc}
              </p>

              <button className="mt-4 px-4 py-2 rounded bg-gradient-to-r from-purple-500 to-pink-500 text-sm hover:scale-105 transition">
                Learn More
              </button>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
};

export default Services;