import { motion } from "framer-motion";
import React from "react";
import Typewriter from "typewriter-effect";

const Home = () => {
  return (
    <div className="relative min-h-screen text-white font-sans">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover -z-10"
      >
        <source src="/videos/1.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/60 -z-10"></div>

      {/* Content */}
      <div className="flex flex-col lg:flex-row items-center justify-between min-h-screen px-6 lg:px-24">
        {/* Left */}
        <motion.div
          className="lg:w-1/2 text-center lg:text-left"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            Hi, I'm <span className="text-blue-400">Ankit</span>
          </h1>

          <div className="text-xl sm:text-2xl font-semibold mb-6 text-blue-300">
            <Typewriter
              options={{
                strings: [
                  "React Developer",
                  "FullStack Developer",
                  "Competitive Programmer",
                ],
                autoStart: true,
                loop: true,
                delay: 50,
                deleteSpeed: 30,
              }}
            />
          </div>

          <p className="max-w-2xl text-base sm:text-lg leading-relaxed mb-8 text-gray-200 bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20">
            Final-year <strong>B.Tech Computer Science student</strong> (CGPA: 7.69/10, graduating 2027) specializing in <strong>full-stack MERN development</strong>.
            Built and deployed 3 production web/mobile applications integrating 30+ REST APIs and 5+ third-party services (payments,
            OTP, KYC, email). Solved 200+ data structure and algorithm problems across competitive coding platforms. Seeking a
            <strong> Trainee Software Engineer role</strong> to build scalable, user-centric applications.
          </p>

          <a
            href="/ankit.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-7 py-3 rounded-xl font-semibold transition shadow-lg"
          >
            View Resume
          </a>
        </motion.div>

        {/* Right */}
        <motion.div
          className="mt-12 lg:mt-0 lg:w-1/2 flex justify-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <img
            src="/images/Ankit.jpg"
            alt="Ankit Kumar"
            className="w-72 h-72 lg:w-80 lg:h-80 object-cover rounded-3xl shadow-2xl border border-white/30"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
