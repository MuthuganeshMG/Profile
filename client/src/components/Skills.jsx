import React, { useEffect, useState } from "react";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaLightbulb,
  FaPuzzlePiece,
  FaUsers,
  FaComments,
  FaSyncAlt,
  FaBolt,
  FaMedal,
  FaUserClock,
} from "react-icons/fa";

import { SiTailwindcss, SiExpress, SiMongodb } from "react-icons/si";

const technicalSkills = [
  { name: "HTML", level: 90, icon: FaHtml5, color: "text-orange-500" },
  { name: "CSS", level: 85, icon: FaCss3Alt, color: "text-blue-500" },
  { name: "JavaScript", level: 75, icon: FaJs, color: "text-yellow-400" },
  { name: "React JS", level: 90, icon: FaReact, color: "text-cyan-400" },
  { name: "Tailwind CSS", level: 80, icon: SiTailwindcss, color: "text-sky-400" },
  { name: "Node JS", level: 85, icon: FaNodeJs, color: "text-green-500" },
  { name: "Express JS", level: 75, icon: SiExpress, color: "text-gray-300" },
  { name: "MongoDB", level: 80, icon: SiMongodb, color: "text-green-400" },
];

const professionalSkills = [
  {
    name: "Creativity",
    level: 90,
    icon: FaLightbulb,
    color: "text-yellow-400",
  },
  {
    name: "Problem Solving",
    level: 85,
    icon: FaPuzzlePiece,
    color: "text-purple-400",
  },
  {
    name: "Teamwork",
    level: 80,
    icon: FaUsers,
    color: "text-blue-400",
  },
  {
    name: "Communication",
    level: 90,
    icon: FaComments,
    color: "text-green-400",
  },
  {
    name: "Adaptability",
    level: 85,
    icon: FaSyncAlt,
    color: "text-pink-400",
  },
  {
    name: "Time Management",
    level: 80,
    icon: FaUserClock,
    color: "text-orange-400",
  },
  {
    name: "Work Ethics",
    level: 90,
    icon: FaMedal,
    color: "text-red-400",
  },
  {
    name: "Self-Motivation",
    level: 950,
    icon: FaBolt,
    color: "text-yellow-500",
  },
];

function SkillCard({ skill, animate, index }) {
  const Icon = skill.icon;

  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-2xl
        p-4
        bg-slate-900/80
        border
        border-slate-700
        dark:bg-gray-100
        dark:border-gray-300
        dark:text-slate-900
        backdrop-blur-sm
        transition-all
        duration-500
        hover:-translate-y-3
        hover:border-cyan-400
        hover:shadow-2xl
        hover:shadow-cyan-500/10
        opacity-0
        animate-fadeUp
        cursor-pointer
      "
      style={{
        animationDelay: `${index * 120}ms`,
        animationFillMode: "forwards",
      }}
    >
      {/* Hover Gradient */}
      <div
        className="
          absolute
          inset-0
          opacity-0
          group-hover:opacity-100
          transition-all
          duration-500
          bg-gradient-to-r
          from-cyan-500/20
          via-purple-500/20
          to-pink-500/20
        "
      />

      {/* Popup Effect - Tooltip/Specification on Hover */}
      <div
        className="
          absolute
          -top-2
          -right-2
          opacity-0
          group-hover:opacity-100
          transition-all
          duration-300
          transform
          group-hover:scale-100
          scale-75
          z-20
        "
      >
        <div className="bg-gradient-to-r from-cyan-400 to-purple-500 text-white text-[8px] font-bold m-3 p-1 rounded-full shadow-lg whitespace-nowrap">
          {skill.level >= 80 ? "⚡ Expert" : skill.level >= 70 ? "💪 Advanced" : "📚 Proficient"}
        </div>
      </div>

      {/* Popup Glow Effect */}
      <div
        className="
          absolute
          -bottom-1
          -left-1
          w-20
          h-20
          bg-cyan-500/0
          group-hover:bg-cyan-500/10
          rounded-full
          blur-xl
          transition-all
          duration-500
        "
      />

      <div className="relative z-10">
        <div className="flex items-center gap-4">
          <Icon
            className={`
              text-2xl
              sm:text-3xl
              cursor-pointer
              ${skill.color}
              transition-all
              duration-500
              group-hover:scale-150
            `}
          />

          <div className="flex-1">
            <div className="flex justify-between items-center">
              <h4 className="text-sm sm:text-base font-semibold group-hover:text-cyan-400 dark:group-hover:text-cyan-600 transition-colors duration-300 mt-2">
                {skill.name}
              </h4>

              <span className="text-xs sm:text-sm text-gray-400 dark:text-gray-600 group-hover:text-cyan-400 dark:group-hover:text-cyan-600 transition-colors duration-300 mt-2">
                {skill.level}%
              </span>
            </div>

            <div className="mt-3 h-2 bg-slate-700 dark:bg-gray-300 rounded-full overflow-hidden">
              <div
                className="
                  h-2
                  rounded-full
                  bg-gradient-to-r
                  from-cyan-400
                  via-blue-500
                  to-purple-500
                  transition-all
                  duration-[2000ms]
                  ease-out
                  group-hover:from-pink-500
                  group-hover:via-cyan-400
                  group-hover:to-blue-500
                "
                style={{
                  width: animate ? `${skill.level}%` : "0%",
                }}
              />
            </div>

            {/* Skill Level Indicator - Popup Detail */}
            <div className="mt-1 flex justify-end">
              <span className="text-[8px] sm:text-[10px] text-gray-500 dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-0 translate-x-2">
                {skill.level >= 90 ? "🏆 Master" : skill.level >= 80 ? "🌟 Expert" : skill.level >= 70 ? "💪 Advanced" : "📚 Learning"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Skills() {

  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimate(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="skills"
      className="
        relative
        py-16
        sm:py-20
        px-4
        sm:px-6
        overflow-hidden
        bg-slate-950
        text-white
        dark:bg-white
        dark:text-slate-900
        transition-all
        duration-500
      "
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/10 blur-[120px]" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-4xl font-bold">
            My{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>

          <p className="mt-4 text-gray-400 max-w-3xl mx-auto">
            I possess a diverse skill set that encompasses both technical and professional abilities, enabling me to excel in various aspects of software development.
          </p>
        </div>

        {/* Two Columns - Both with Same Style */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Technical Skills */}
          <div
            className="
              rounded-3xl
              p-5
              sm:p-6
              border
              border-slate-800
              bg-slate-900/30
              backdrop-blur-md
              dark:bg-white
              dark:border-gray-300
              transition-all
              duration-500
              hover:border-cyan-400/50
              hover:shadow-xl
              hover:shadow-cyan-500/5
            "
          >
            <h3 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Technical Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {technicalSkills.map((skill, index) => (
                <SkillCard
                  key={skill.name}
                  skill={skill}
                  animate={animate}
                  index={index}
                />
              ))}
            </div>
          </div>

          {/* Professional Skills - Same Style as Technical */}
          <div
            className="
              rounded-3xl
              p-5
              sm:p-6
              border
              border-slate-800
              bg-slate-900/30
              backdrop-blur-md
              dark:bg-white
              dark:border-gray-300
              transition-all
              duration-500
              hover:border-purple-400/50
              hover:shadow-xl
              hover:shadow-purple-500/5
            "
          >
            <h3 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Professional Skills
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {professionalSkills.map((skill, index) => (
                <SkillCard
                  key={skill.name}
                  skill={skill}
                  animate={animate}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}