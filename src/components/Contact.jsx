import React from "react";
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone } from "react-icons/fa";

const Contact = () => {
  return (
    <section id = "contact" className="flex items-center justify-center bg-gray-800 text-white px-4 py-10">
      <div className="w-full max-w-lg bg-gray-900 rounded-2xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-center mb-8">Contact Me</h1>

        <div className="flex flex-col gap-4">
          <a
            href="https://www.linkedin.com/in/muthukumar-p-9a0617298"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-gray-700 hover:bg-gray-600 p-4 rounded-lg transition w-full"
          >
            <FaLinkedin className="text-blue-500 text-2xl flex-shrink-0" />
            <span className="text-lg break-all">
              Muthukumar P
            </span>
          </a>
          <a
            href="https://github.com/Muthu-Muthukumar"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-gray-700 hover:bg-gray-600 p-4 rounded-lg transition w-full"
          >
            <FaGithub className="text-white text-2xl flex-shrink-0" />
            <span className="text-lg break-all">Muthu-Muthukumar</span>
          </a>

          <a
            href="mailto:pmuthukumar386@gmail.com"
            className="flex items-center gap-3 bg-gray-700 hover:bg-gray-600 p-4 rounded-lg transition w-full"
          >
            <FaEnvelope className="text-red-500 text-2xl flex-shrink-0" />
            <span className="text-lg break-all">pmuthukumar386@gmail.com</span>
          </a>

          <a
            href="tel:+917639371119"
            className="flex items-center gap-3 bg-gray-700 hover:bg-gray-600 p-4 rounded-lg transition w-full"
          >
            <FaPhone className="text-green-500 text-2xl flex-shrink-0" />
            <span className="text-lg break-all">+917639371119</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
