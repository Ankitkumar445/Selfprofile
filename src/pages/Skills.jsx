import { motion } from "framer-motion";
import React, { useEffect } from "react";

const skills = [
  { name: "React", level: 60, image: "/images/react.png" },
  { name: "Java", level: 85, image: "/images/java.jpg" },
  { name: "MongoDB", level: 26, image: "/images/mdb.png" },
  { name: "DSA", level: 40, image: "/images/d.jpg" },
  { name: "HTML", level: 90, image: "/images/ht.png" },
  { name: "CSS", level: 90, image: "/images/css.jpg" },
  { name: "JS", level: 70, image: "/images/js.png" },
  { name: "GitHub", level: 80, image: "/images/gh.png" },
  { name: "TailwindCSS", level: 70, image: "/images/t.png" },
  { name: "Vite", level: 80, image: "/images/v.jpg" },
  { name: "Photoshop ", level: 60, image: "/images/ps.jpg" },
  { name: "Python", level: 50, image: "/images/p.jpg" },
  { name: "NodeJS", level: 40, image: "/images/node.jpg" },
  { name: "jQuery", level: 80, image: "/images/q.png" },
  { name: "C ", level: 30, image: "/images/c.png" },
];

const Skills = () => {
  // 👇 Disable scroll
  // useEffect(() => {
  //   document.body.style.overflow = "hidden";
  //   return () => {
  //     document.body.style.overflow = "auto";
  //   };
  // }, []);

  return (
    <div className="relative min-h-screen text-white font-sans bg-black/60">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed top-0 left-0 w-full h-full object-cover -z-10"
      >
        <source src="/videos/bac1.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <motion.div
        className="p-4 sm:p-8 max-w-6xl mx-auto pb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-center pt-20 drop-shadow-lg">About Me</h2>

        <p className="text-base sm:text-lg mb-6 text-gray-200 bg-black/50 p-4 rounded-xl shadow-md backdrop-blur-md">
          I am a Computer Science student passionate about modern frontend technologies,
          especially <strong>React</strong>. I also create educational content on YouTube as
          <strong> "NextGen Engineers by Ankit."</strong> I specialize in building responsive UIs and solving
          complex problems using <strong>DSA</strong>.
        </p>

        <h3 className="text-2xl font-semibold mb-4 text-center">My Skills</h3>

        {/* Compact Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 sm:gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="bg-white/10 border border-white/20 backdrop-blur-md rounded-lg p-2 flex flex-col items-center justify-center shadow-md hover:shadow-blue-500/40 transition duration-300 hover:scale-105"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
            >
              <img
                src={skill.image}
                alt={skill.name}
                className="w-12 h-12 sm:w-16 sm:h-16 object-contain mb-2"
              />
              <div className="w-full bg-gray-300 h-1.5 rounded-full mb-1">
                <motion.div
                  className="bg-blue-500 h-1.5 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
              <span className="text-white text-xs font-semibold">{skill.level}%</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Skills;
