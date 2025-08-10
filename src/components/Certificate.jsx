import React from 'react';

const Certificates = () => {
  const certificateData = [
    {
      title: 'Cyber Security and Privacy',
      org: 'NPTEL',
      year: '2024',
      link: '#',
    },
    {
      title: 'Blockchain and Its Application',
      org: 'NPTEL',
      year: '2025',
      link: '#',
    },
    {
      title: 'Python',
      org: 'Hackerrank',
      year: '2025',
      link: 'https://www.hackerrank.com/certificates/iframe/ba8452ac3e81',
    },
    {
      title: 'CSS',
      org: 'Hackerrank',
      year: '2025',
      link: 'https://www.hackerrank.com/certificates/iframe/3ec0ca69e692',
    },
    {
      title: 'MongoDB Basics For Students',
      org: 'MongoDB',
      year: '2025',
      link: 'https://learn.mongodb.com/c/7hndArwOQjyp1ts4SqZexA',
    },
    {
      title: 'SQL',
      org: 'SkillRack',
      year: '2025',
      link: 'www.skillrack.com/cert/549095/DON',
    },
    {
      title: 'JAVA',
      org: 'SkillRack',
      year: '2024',
      link: 'https://www.skillrack.com/cert/498651/OVR',
    },
    {
      title: 'C',
      org: 'SkillRack',
      year: '2024',
      link: 'https://www.skillrack.com/cert/466756/VWV',
    },
  ];

  return (
    <section
      id="certificates"
      className="min-h-screen flex items-center justify-center px-4 py-12 bg-gray-800 border-b border-gray-700"
    >
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-3xl font-bold text-white mb-16 text-center">Certificates</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 text-white">
          {certificateData.map((cert, index) => (
            <div
              key={index}
              className="bg-gray-700 p-6 rounded-xl shadow hover:shadow-lg hover:scale-105 transition duration-300"
            >
              <h3 className="text-xl font-semibold mb-2">{cert.title}</h3>
              <p className="text-gray-300">{cert.org}</p>
              <p className="text-gray-400 text-sm mb-4">{cert.year}</p>
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                View Certificate
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
