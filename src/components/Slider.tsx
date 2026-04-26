import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import img1 from "../assets/img1.png";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpeg";

const images = [img1, img2, img3, img4];

const Slider = () => {
  const [index, setIndex] = useState(0);

  // 🔁 Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000); // 3 sec

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-black flex justify-center items-center">

      <div className="relative w-[90%] md:w-[70%] h-[250px] md:h-[400px] overflow-hidden rounded-2xl">

        {/* 🔥 Image Animation */}
        <AnimatePresence mode="wait">
          <motion.img
            key={index}
            src={images[index]}
            alt="slider"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute w-full h-full object-cover rounded-2xl"
          />
        </AnimatePresence>

        {/* 🌑 Dark overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* 🔘 Dots */}
        <div className="absolute bottom-4 w-full flex justify-center gap-2">
          {images.map((_, i) => (
            <div
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full cursor-pointer ${
                i === index
                  ? "bg-purple-500"
                  : "bg-gray-400/50"
              }`}
            ></div>
          ))}
        </div>

      </div>

    </section>
  );
};

export default Slider;