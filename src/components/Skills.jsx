import React from 'react';
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaPython,
  FaJava,
  FaDatabase,
} from 'react-icons/fa';
import { SiTailwindcss } from 'react-icons/si';

const Skills = () => {
  const skills = [
    { icon: <FaHtml5 className="text-orange-600" />, name: 'HTML' },
    { icon: <FaCss3Alt className="text-blue-500" />, name: 'CSS' },
    { icon: <FaJsSquare className="text-yellow-400" />, name: 'JavaScript' },
    { icon: <FaReact className="text-cyan-400" />, name: 'React' },
    { icon: <SiTailwindcss className="text-teal-300" />, name: 'Tailwind' },
    { icon: <FaPython className="text-yellow-300" />, name: 'Python' },
    { icon: <FaJava className="text-red-600" />, name: 'Java' },
    { icon: <FaDatabase className="text-green-400" />, name: 'SQL' },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen flex items-center justify-center px-4 py-12 bg-gray-800 border-b border-gray-700"
    >
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-3xl font-bold text-white mb-16 text-center">Skills</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 text-white">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center bg-gray-700 p-6 rounded-xl shadow hover:shadow-lg hover:scale-105 transition duration-300"
            >
              <div className="text-5xl mb-4">{skill.icon}</div>
              <p className="text-lg font-medium">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
