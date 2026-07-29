import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";

const Projects = () => {
  const projectList = [
    {
      title: "Room Link",
      description: "A secure, end-to-end encrypted note and file sharing application that allows users to create temporary rooms with auto-expiry. Built with a strong focus on privacy, real-time updates, and seamless sharing without any login requirement.",
      image: "/projects/roomlink.png",
      demoLink: "https://room-link-two.vercel.app/",
      codeLink: "https://github.com/Ankitkumar445",
    },
    ,
    {
      title: "AI Trip",
      description: "An AI-powered travel planning platform that helps users discover destinations, generate personalized itineraries, and get real-time travel insights. Designed to enhance the travel experience using intelligent recommendations and modern web technologies.",
      image: "/projects/aitrip.png",
      demoLink: "https://sih-2025-fql6.vercel.app/",
      codeLink: "https://github.com/ankit/music-finder",
    },
    ,
    {
      title: "RidgeBridge",
      description: "Built a full-stack MERN ride-booking platform with secure authentication, Razorpay payments, Twilio OTP/notifications, Brevo email integration, and Expo-based cross-platform mobile support.",
      image: "/projects/image.png",
      demoLink: null,
      codeLink: "https://github.com/Ankitkumar445/RidgeBridge-Frontend",
    },
    
  ];

  return (
    <section className="relative w-full pt-20 pb-20 overflow-hidden">

      
      {/* 🔹 BACKGROUND VIDEO */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover -z-20"
      >
        <source src="/videos/3.mp4" type="video/mp4" />
      </video>

      {/* 🔹 DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/30 -z-10"></div>

      {/* 🔹 CONTENT */}
      <motion.div
        className="relative z-10 px-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-white mb-10 sm:mb-16 pt-4">
          My Projects
        </h2>

        {/* 🔥 2-COLUMN GRID */}
        <div className="flex justify-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 max-w-6xl w-full px-4">
            {projectList.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;



// {/* <section className="relative min-h-screen w-full bg-black overflow-hidden">

//   {/* Background Video */}
//   <video
//     autoPlay
//     loop
//     muted
//     playsInline
//     className="absolute inset-0 w-full h-full object-cover -z-20"
//   >
//     <source src="/videos/3.mp4" type="video/mp4" />
//   </video>

//   {/* Overlay */}
//   <div className="absolute inset-0 bg-black/60 -z-10"></div>

//   {/* Content */}
//   <div className="relative z-10">
//     {/* cards / text */}
//   </div>

// </section> */}
