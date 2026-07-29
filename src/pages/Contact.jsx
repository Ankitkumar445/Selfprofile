import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <div className="relative min-h-screen text-white font-sans bg-black/20">
      
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed top-0 left-0 w-full h-full object-cover -z-10 pointer-events-none"
      >
        {/* ✅ FIX 1: correct public path */}
       <source src="/videos/2.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    <motion.div
      className="p-4 sm:p-8 max-w-xl mx-auto pb-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center pt-20">Contact Me</h2>

      <div className="flex justify-center gap-6 text-2xl sm:text-3xl mb-8 text-blue-200">
        <a href="https://linkedin.com/in/ankit-kumar-035083304/" target="_blank"><FaLinkedin /></a>
        <a href="https://github.com/Ankitkumar445" target="_blank"><FaGithub /></a>
        <a href="mailto:ankit.kumar.jusco@gmail.com"><FaEnvelope /></a>
      </div>

      <form className="space-y-4">
        <input type="text" placeholder="Your Name" className="text-black w-full border border-gray-300 p-3 rounded" />
        <input type="email" placeholder="Your Email" className="text-black w-full border border-gray-300 p-3 rounded" />
        <textarea placeholder="Your Message" className=" text-black w-full border border-gray-300 p-3 rounded h-32"></textarea>
        <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 w-full sm:w-auto">Send Message</button>
      </form>
    </motion.div>
    </div>
  );
};

export default Contact;
