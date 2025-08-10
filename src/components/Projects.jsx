import React from 'react';

const Projects = () => {
  return (
    <section id='projects' className='min-h-screen flex items-center justify-center px-4 py-16 bg-gray-800 border-b border-gray-700'>
      <div className='max-w-6xl mx-auto'>
        <h1 className="text-4xl font-bold text-center text-white mb-12">Projects</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          
          <div className='bg-gray-700 rounded-xl overflow-hidden shadow hover:shadow-lg hover:scale-105 transition duration-300'>
            <img
              src="/weather.jpg"
              alt="Project 1"
              className="w-full h-40 object-cover"
            />
            <div className='p-4 text-center'>
              <h2 className="text-lg font-semibold text-white mb-2">Weather dashboard</h2>
              <p className="text-sm text-gray-300">This project displays the weekly and hourly weather forecast based on the city name,using data from OpenWeather API.it's built with Next.js and Tailwind CSS</p>
            </div>
          </div>

      
          <div className='bg-gray-700 rounded-xl overflow-hidden shadow hover:shadow-lg hover:scale-105 transition duration-300'>
            <img
              src="/task.jpg"
              alt="Project 2"
              className="w-full h-40 object-cover"
            />
            <div className='p-4 text-center'>
              <h2 className="text-lg font-semibold text-white mb-2">Team Task Manger</h2>
              <p className="text-sm text-gray-300">A Role based task management app where team leads can assign and delete task,and team members can view and update them.Built with Next.js and Tailwind CSS</p>
            </div>
          </div>

          <div className='bg-gray-700 rounded-xl overflow-hidden shadow hover:shadow-lg hover:scale-105 transition duration-300'>
            <img
              src="/plant.jpg"
              alt="Project 3"
              className="w-full h-40 object-cover"
            />
            <div className='p-4 text-center'>
              <h2 className="text-lg font-semibold text-white mb-2">Plant Disease Detection</h2>
              <p className="text-sm text-gray-300">An Ai and Machine learning based application to detect plant diseases from leaf images .Built with HTML(frontend) and python (backend)</p>
            </div>
          </div>

          <div className='bg-gray-700 rounded-xl overflow-hidden shadow hover:shadow-lg hover:scale-105 transition duration-300'>
            <img
              src="/student.jpg"
              alt="Project 4"
              className="w-full h-40 object-cover"
            />
            <div className='p-4 text-center'>
              <h2 className="text-lg font-semibold text-white mb-2">Student Result Generation</h2>
              <p className="text-sm text-gray-300">An automated project developed using UiPath to generate student results efficiently.It automates data processing,result calculation and report generation</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
