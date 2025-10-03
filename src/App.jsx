import React from "react";
import { motion, useAnimation } from "framer-motion";
const App = () => {
  return (
    <div className="bg-[#14161b] w-full h-screen flex items-center justify-center">
      <div className="h-[80vh] w-[700px] max-w-[800px] p-4 m-10 bg-white  flex flex-col items-start ">
        <div className="mb-3 h-1/4">
          <h1 className="font-bold text-xl font-gray-200 ">
            What We Build, <br />
            We Build Right
          </h1>
        </div>

        <div className="w-full relative flex-1 text-white ">
          {cards.map((item, i) => (
            <motion.div
              key={item.id}
              className={`w-3/4 h-56 absolute bottom-4  rounded-lg p-3 shadow-lg 
                ${i === 0 ? "bg-red-500  left-0 z-30" : ""}
                ${i === 1 ? "bg-cyan-300  right-12 sm:right-19 z-20 " : ""}
                ${i === 2 ? "bg-blue-950 right-0 z-10 " : ""}
                `}
                initial={{ x: 300, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
            >
              <h2 className="text-xl font-semibold">{item.title}</h2>
              <p className="w-3/4 absolute bottom-3">{item.para}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
const cards = [
  {
    id: 1,
    title: "Custom Web Applications",
    para: "From dashboards to platforms, we build scalable, secure, and fully tailored web solutions that power your business forward",
    color: "bg-red-500",
    number: 1,
  },
  {
    id: 2,
    title: "Mobile App Development",
    para: "User-first mobile apps built with performance and usability in mind—for iOS, Android, or cross-platform.",
    color: "bg-cyan-300",
    number: 2,
  },
 {
    id: 3,
    title: "UI/UX & Product Design",
    para: "We design digital experiences that feel as good as they look—intuitive, elegant, and built for conversion.",
    color: "bg-blue-900",
    number: 3,
  },
];

