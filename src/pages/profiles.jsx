
import React, { useState, useEffect } from "react";


const profiles = {
  leetcode: {
    name: "LeetCode",
    total: 901,
    badges: 25,
    easy: 271,
    med: 480,
    hard: 150,
    totalQues: 3243,
    profileUrl: "https://leetcode.com/u/Ankitkumar-123/",
  },
  codingninja: {
    name: "Coding Ninja",
    total: 600,
    badges: 15,
    easy: 200,
    med: 300,
    hard: 100,
    totalQues: 2000,
    profileUrl: "https://www.geeksforgeeks.org/user/moviessov49j/",
  },
  gfg: {
    name: "GFG",
    total: 750,
    badges: 20,
    easy: 250,
    med: 350,
    hard: 150,
    totalQues: 3000,
    profileUrl: "https://auth.geeksforgeeks.org/user/your_username",
  },
  codechef: {
    name: "CodeChef",
    total: 520,
    badges: 10,
    easy: 180,
    med: 250,
    hard: 90,
    totalQues: 1500,
    profileUrl: "https://www.codechef.com/users/your_username",
  },
};

const platforms = Object.keys(profiles);

const CodingTabs = () => {
  const [activeTab, setActiveTab] = useState("leetcode");

  const current = profiles[activeTab];
  const easyPercent = ((current.easy / current.totalQues) * 100).toFixed(1);
  const medPercent = ((current.med / current.totalQues) * 100).toFixed(1);
  const hardPercent = ((current.hard / current.totalQues) * 100).toFixed(1);

  //  useEffect(() => {
  //     document.body.style.overflow = "hidden";
  //     return () => {
  //       document.body.style.overflow = "auto";
  //     };
  //   }, []);

  return (
    <div className="relative min-h-screen text-white font-sans">
      {/* ✅ Background Video Fix */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 w-full h-full object-cover -z-10"
      >
        <source src="/videos/4.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="min-h-screen bg-black/10 text-white flex flex-col items-center justify-center p-4 pt-24 pb-12 font-sans">
      
      <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold mb-8 sm:mb-15 text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600  tracking-wide animate-pulse">Coding Platforms</h1>

           {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-6">
          {platforms.map((key) => (
            <button
              key={key}
              className={`px-3 sm:px-4 py-2 rounded-full text-sm sm:text-lg font-bold shadow-md transition-all duration-300 
                ${activeTab === key
                  ? "bg-blue-500 text-black"
                  : "bg-black border border-blue-500 text-green-300 hover:bg-blue-800"}`}
              onClick={() => setActiveTab(key)}
            >
              {profiles[key].name}
            </button>
          ))}
        </div>

        {/* Card */}
        <div className="bg-sky-900 border text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600   border-blue-500 p-4 sm:p-6 rounded-xl shadow-lg w-full max-w-3xl">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mb-4">
            <h2 className="text-xl sm:text-2xl font-semibold">{current.name}</h2>
            <a
              href={current.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 border rounded-full hover:bg-white hover:text-black transition-all"
            >
              Visit Profile
            </a>
          </div>

          <div className="flex flex-wrap gap-4 items-center">
            <div className="bg-white/10 p-4 rounded-lg">
              <p>Total Que: <strong>{current.total}</strong> / {current.totalQues}</p>
              <p>Badges: <strong>{current.badges}</strong></p>
              <div className="mt-2 space-y-1 text-sm">
                <p className="text-green-400">Easy: {current.easy}</p>
                <p className="text-yellow-400">Medium: {current.med}</p>
                <p className="text-red-400">Hard: {current.hard}</p>
              </div>
            </div>

            <div className="flex-1 min-w-[200px] space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-12">Easy</span>
                <div className="flex-1 h-2 bg-gray-700 rounded">
                  <div className="bg-green-500 h-2 rounded" style={{ width: `${easyPercent}%` }} />
                </div>
                <span>{easyPercent}%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-12">Med</span>
                <div className="flex-1 h-2 bg-gray-700 rounded">
                  <div className="bg-yellow-400 h-2 rounded" style={{ width: `${medPercent}%` }} />
                </div>
                <span>{medPercent}%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-12">Hard</span>
                <div className="flex-1 h-2 bg-gray-700 rounded">
                  <div className="bg-red-500 h-2 rounded" style={{ width: `${hardPercent}%` }} />
                </div>
                <span>{hardPercent}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodingTabs;
