import { motion } from "framer-motion";

const jobs = [
  { title: "Frontend Developer", type: "React / Tailwind" },
  { title: "Backend Developer", type: "Node.js / Express" },
  { title: "UI/UX Designer", type: "Figma / Design" },
];

const JobVacancy = () => {
  return (
    <section className="py-20 bg-black text-white text-center">

      {/* Title */}
      <h2 className="text-4xl mb-12 bg-gradient-to-r from-green-400 to-blue-500 text-transparent bg-clip-text font-bold">
        🚀 We Are Hiring
      </h2>

      {/* Jobs */}
      <div className="grid md:grid-cols-3 gap-6 px-6 md:px-12">

        {jobs.map((job, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl 
                       hover:shadow-[0_0_25px_rgba(34,197,94,0.4)]"
          >
            <h3 className="text-lg font-semibold text-green-400">
              {job.title}
            </h3>
            <p className="text-gray-400 text-sm mt-2">{job.type}</p>

            <button className="mt-4 px-4 py-2 bg-green-500 text-black rounded-full hover:scale-105 transition">
              Apply Now
            </button>
          </motion.div>
        ))}

      </div>
    </section>
  );
};

export default JobVacancy;