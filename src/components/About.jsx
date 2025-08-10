import { BuildingOffice2Icon } from '@heroicons/react/16/solid';
import { BuildingOfficeIcon } from '@heroicons/react/24/outline';
import { AcademicCapIcon, BuildingLibraryIcon } from '@heroicons/react/24/solid';

export default function About() {
  return (
    <section id="about" className="min-h-screen px-4 py-12 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mt-16">About Me</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-18 sm:mt-30">
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-4 border-b text-center border-gray-600 pb-2">About Me</h2>
            <p className="text-gray-300">
              Hi! I'm Muthukumar, currently pursuing B.E. in Computer Science Engineering at Mount Zion College of Engineering and Technology.
              I'm passionate about Full Stack Development, Iot. I love building clean and efficient apps that solve real problems.
            </p>
          </div>
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-4 border-b border-gray-600 pb-2 text-center">Education</h2>
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <AcademicCapIcon className="w-7 h-7 text-blue-400 mt-1" />
                <div>
                  <h3 className="font-semibold">B.E. CSE – Mount Zion College of Engineering and Technology</h3>
                  <p className="text-sm text-gray-400">2022 – Present</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <BuildingLibraryIcon className="w-6 h-6 text-blue-400 mt-1" />
                <div>
                  <h3 className="font-semibold">SMS Hr Sec School</h3>
                  <p className="text-sm text-gray-400">2018 – 2023</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <BuildingOfficeIcon className="w-6 h-6 text-blue-400 mt-1" />
                <div>
                  <h3 className="font-semibold">Vkk Middle School </h3>
                  <p className="text-sm text-gray-400">2010 – 2018</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
