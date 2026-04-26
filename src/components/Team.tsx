import { motion } from "framer-motion";
import ceoImg from "../assets/ceo.jpeg";
import cooImg from "../assets/coo.jpeg"; 

const Team = () => {
  return (
    <section className="py-20 px-6 bg-black text-white flex justify-center">
      <div className="max-w-6xl w-full space-y-20">

        {/* ================= CEO ================= */}
        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-purple-600/20 blur-2xl rounded-full"></div>

            <img
              src={ceoImg}
              alt="CEO"
              className="relative z-10 w-full max-w-sm mx-auto rounded-2xl 
              border border-white/10 shadow-[0_0_40px_rgba(168,85,247,0.3)]"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
              Meet Our CEO
            </h2>

            <h3 className="text-2xl font-semibold">Mr. Akash</h3>

            <p className="text-purple-400 mb-4">
              Founder & Chief Executive Officer
            </p>

            <p className="text-gray-400">
              Leading innovation and driving the company's vision with modern
              software solutions, AI, and scalable technology.
            </p>
          </motion.div>
        </div>

        {/* ================= COO ================= */}
        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Content FIRST (reverse style 🔥) */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-purple-400 text-transparent bg-clip-text">
              Meet Our COO
            </h2>

            <h3 className="text-2xl font-semibold">Mr. Abhijit</h3>

            <p className="text-pink-400 mb-4">
              Chief Operating Officer
            </p>

            <p className="text-gray-400">
              Managing operations, ensuring smooth project delivery, and scaling
              business processes efficiently across global clients.
            </p>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-pink-500/20 blur-2xl rounded-full"></div>

            <img
              src={cooImg}
              alt="COO"
              className="relative z-10 w-full max-w-sm mx-auto rounded-2xl 
              border border-white/10 shadow-[0_0_40px_rgba(236,72,153,0.3)]"
            />
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Team;