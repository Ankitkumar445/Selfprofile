// import { Link } from "react-router-dom";

// const Navbar = () => {
//   return (
//     <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white shadow-lg p-4 px-8 flex justify-between items-center ">
//       <h1 className="text-2xl font-extrabold tracking-wide text-blue-400 hover:text-white transition duration-300">
//         Ankit's Portfolio
//       </h1>
//       <ul className="flex gap-8 text-lg font-medium">
//         <li>
//           <Link
//             to="/"
//             className="hover:text-blue-400 transition duration-300"
//           >
//             Home
//           </Link>
//         </li>
//         <li>
//           <Link
//             to="/skills"
//             className="hover:text-blue-400 transition duration-300"
//           >
//             Skills
//           </Link>
//         </li>
//         <li>
//           <Link
//             to="/profiles"
//             className="hover:text-blue-400 transition duration-300"
//           >
//             Coding Profile
//           </Link>
//         </li>
//         <li>
//           <Link
//             to="/projects"
//             className="hover:text-blue-400 transition duration-300"
//           >
//             Projects
//           </Link>
//         </li>
//         <li>
//           <Link
//             to="/contact"
//             className="hover:text-blue-400 transition duration-300"
//           >
//             Contact
//           </Link>
//         </li>
//       </ul>
//     </nav>
//   );
// };

// export default Navbar;
import { Link } from "react-router-dom";
import { useState } from "react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/skills", label: "Skills" },
  { to: "/profiles", label: "Coding Profile" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white shadow-lg">
      <div className="h-16 flex justify-between items-center px-4 sm:px-8">
        <h1 className="text-xl sm:text-2xl font-extrabold tracking-wide text-blue-400">
          Ankit's Portfolio
        </h1>

        {/* Desktop nav */}
        <ul className="hidden md:flex gap-8 text-lg font-medium">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link to={link.to} className="hover:text-blue-400">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger button */}
        <button
          className="md:hidden flex flex-col justify-center items-center gap-1.5 w-9 h-9"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <span className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-opacity duration-300 ${isOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile dropdown menu */}
      <ul
        className={`md:hidden bg-gray-900/95 overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 py-2" : "max-h-0"
        }`}
      >
        {navLinks.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              onClick={() => setIsOpen(false)}
              className="block px-8 py-3 text-lg font-medium hover:text-blue-400 hover:bg-white/5"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
