import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs } from "react-icons/fa";
import { SiExpress  } from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";
import { GrMysql } from "react-icons/gr";



import React from "react";

const technologies = [
  { name: "HTML5", icon: <FaHtml5 />, type: "Lenguaje", color: "text-orange-600" },
  { name: "CSS3", icon: <FaCss3Alt />, type: "Lenguaje", color: "text-blue-600" },
  { name: "JavaScript", icon: <FaJs />, type: "Lenguaje", color: "text-yellow-400" },
  { name: "React", icon: <FaReact />, type: "Framework", color: "text-cyan-400" },
  { name: "Node.js", icon: <FaNodeJs />, type: "Framework", color: "text-green-600" },
  { name: "Express.js", icon: <SiExpress />, type: "Framework", color: "text-gray-700" },
  { name: "TailwindCss", icon: <RiTailwindCssFill />, type: "Framework", color: "text-gray-800" },
  { name: "MySql", icon: <GrMysql />, type: "Framework", color: "text-gray-800" },
];

const TechStack = () => {
  return (
    <section className="py-12 bg-gray-100 " id="tech">
      <div className="text-center mb-10 " >
        <h2 className="text-3xl font-bold text-gray-800">Tecnologías que uso</h2>
        <p className="text-gray-600">Lenguajes, frameworks y herramientas en mi stack</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-6 md:px-20">
        {technologies.map((tech, index) => (
          <div

            key={index}
            className="bg-white shadow-xl rounded-xl p-4 flex flex-col items-center justify-center transition transform hover:scale-105"
          >
            <div className={`text-5xl mb-3 ${tech.color}`}>{tech.icon}</div>
            <p className="text-lg font-semibold text-gray-800">{tech.name}</p>
            <span className="text-xs mt-1 px-2 py-0.5 bg-gray-200 rounded-full text-gray-600">
              {tech.type}
            </span>
          </div>
        ))}
      </div>

      
    </section>
  );
};

export default TechStack;
