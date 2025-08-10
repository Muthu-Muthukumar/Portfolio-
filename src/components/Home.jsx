import React from "react";
import { Typewriter } from "react-simple-typewriter";

export default function Home() {
  return (
    <section className=" flex flex-col items-center justify-center min-h-screen px-4 py-10 text-center bg-gray-800">
      <img
        src="public\Photo .jpg" 
        alt="Profile"
        className="w-32 h-32 md:w-40 md:h-40 rounded-full shadow-lg object-cover mb-6"
      />

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
Hi, I'm Muthukumar

      </h1>

      <h2 className="text-lg md:text-xl text-indigo-400 mb-4">
        <Typewriter
          words={["Student", "Future Software Engineer", "Tech Enthusiast"]}
          loop
          cursor
          cursorStyle="|"
          typeSpeed={70}
          deleteSpeed={50}
          delaySpeed={1000}
        />
      </h2>

      <p className="max-w-xl text-gray-300 mb-6 px-2">
        I am a passionate student who loves creating clean and user-friendly
        web applications. My goal is to turn complex problems into elegant
        solutions while continuously learning and improving my skills.
      </p>

      <div className="flex gap-4">
        <a
          href="#contact"
          className="border border-indigo-600 text-indigo-400 px-5 py-2 rounded-lg shadow hover:bg-indigo-50 hover:text-indigo-600 transition duration-300"
        >
          Contact
        </a>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-indigo-600 text-indigo-400 px-5 py-2 rounded-lg shadow hover:bg-indigo-50 hover:text-indigo-600 transition duration-300"
        >
          Resume
        </a>
      </div>
    </section>
  );
}
