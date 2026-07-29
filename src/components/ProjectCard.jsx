import { motion } from "framer-motion";

const ProjectCard = ({ title, description, image, demoLink, codeLink }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className="max-w-6xl mx-auto"
    >
      <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 sm:p-10 flex flex-col items-center gap-6 h-full ">

  {/* IMAGE */}
  <img
    src={image}
    alt={title}
    className="w-full h-48 sm:h-56 object-cover rounded-2xl  shadow-xl"
  />

  {/* TITLE */}
  <h3 className="text-xl sm:text-2xl font-bold text-white  text-center">
    {title}
  </h3>

  {/* DESCRIPTION */}
  <p className="text-gray-200 text-center text-sm">
    {description}
  </p>

  {/* BUTTONS */}
  <div className="flex flex-wrap justify-center gap-4 pt-2">
    {demoLink ? (
      <a
        href={demoLink}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Live Demo
      </a>
    ) : (
      <span className="bg-gray-600/60 text-gray-300 px-5 py-2 rounded-lg cursor-not-allowed select-none">
        Not Live Yet
      </span>
    )}
    <a
      href={codeLink}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-gray-400 px-5 py-2 rounded-lg hover:bg-gray-800 transition"
    >
      GitHub
    </a>
  </div>
</div>

    </motion.div>
  );
};

export default ProjectCard;
