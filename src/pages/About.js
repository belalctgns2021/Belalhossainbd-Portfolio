import React from 'react';

const About = () => {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-12 md:py-16">
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me<span className="text-primary">.</span></h2>
        <div className="h-1 w-20 bg-primary rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
        <div className="lg:col-span-4 flex flex-col items-center lg:items-start order-2 lg:order-1">
          <div className="relative w-full max-w-sm">
            <div className="absolute inset-0 border-2 border-primary rounded-xl transform translate-x-4 translate-y-4"></div>
            <div className="relative rounded-xl overflow-hidden shadow-2xl aspect-[4/5] bg-surface-dark">
              <img 
                alt="Jensen Omega Profile" 
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" 
                src="https://i.postimg.cc/TYSwyDgc/image-2026-01-05-191209868.png"
              />
              <div className="absolute inset-0 bg-primary/10 hover:bg-transparent transition-colors duration-300"></div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 w-full mt-8 max-w-sm">
            <div className="bg-white dark:bg-surface-dark p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-800 text-center">
              <span className="block text-2xl font-bold text-primary">1+</span>
              <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">Years Exp.</span>
            </div>
            <div className="bg-white dark:bg-surface-dark p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-800 text-center">
              <span className="block text-2xl font-bold text-primary">12+</span>
              <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">Projects</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-8 order-1 lg:order-2">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-4">
              Architecting digital experiences with passion and precision.
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
              Hello! I'm Belal Hossain, a dedicated Frontend Developer with a deep-rooted love for creating efficient, scalable, and user-centric web applications. My journey into tech started with a simple curiosity about how the internet works, which quickly spiraled into a career obsessing over clean code and intuitive user interfaces.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              I specialize in full-stack development using the JavaScript ecosystem. Whether it's crafting pixel-perfect frontends with React or engineering robust backend systems with Node.js, I approach every project with a problem-solving mindset and a commitment to excellence.
            </p>
          </div>

          <div className="bg-surface-light dark:bg-surface-dark p-6 md:p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 text-primary">
              <span className="material-symbols-outlined text-9xl">format_quote</span>
            </div>
            <h4 className="text-xl font-bold mb-3 text-primary flex items-center gap-2">
              <span className="material-symbols-outlined">psychology</span> My Philosophy
            </h4>
            <p className="text-gray-600 dark:text-gray-300 italic relative z-10">
              "I believe that code is more than just instructions for a computer; it's a medium for solving human problems. I strive to write software that not only functions perfectly but is also maintainable, accessible, and a joy to use. Simplicity is the ultimate sophistication."
            </p>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">Technical Expertise</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  icon: "code",
                  title: "Frontend Development",
                  description: "Creating responsive, interactive UIs with React, Vue, and Tailwind CSS."
                },
                {
                  icon: "dns",
                  title: "Backend Architecture",
                  description: "Building RESTful APIs, database management (MongoDB), and server logic."
                },
                {
                  icon: "devices",
                  title: "UI/UX Implementation",
                  description: "Translating design mockups into functional, accessible, and polished web pages."
                },
                {
                  icon: "rocket_launch",
                  title: "DevOps & Tools",
                  description: "Version control (Git), CI/CD pipelines, Docker, and cloud deployment."
                }
              ].map((skill, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors border border-transparent hover:border-gray-200 dark:hover:border-gray-700">
                  <div className="bg-primary/10 p-3 rounded-lg text-primary">
                    <span className="material-symbols-outlined">{skill.icon}</span>
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-800 dark:text-white">{skill.title}</h5>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{skill.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Professional Journey Timeline */}
      <div className="max-w-4xl mx-auto mt-24">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold mb-2">My Professional Journey</h3>
          <p className="text-gray-500 dark:text-gray-400">Milestones that define my career path</p>
        </div>
        
        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 before:to-transparent dark:before:via-gray-700">
          {[
            
            {
              icon: "work",
              title: "Senior Excutive  Business and Planning  & IT",
              company: "Feng Qun Composite",
              period: "2025 - Present",
              description: "Leading the frontend team in rebuilding the legacy platform using React and Next.js. Improved site performance by 40% and established new coding standards.",
              current: true
            },
            {
              icon: "code",
              title: "Frontend Development ",
              company: "Sunshine IT",
              period: "Intern",
              description: "Developed custom websites and e-commerce solutions for diverse clients. Worked extensively with Node.js APIs and interactive JavaScript frontends."
            },
            {
              icon: "school",
              title: "Dimploma in Computer Science",
              company: "Daffodin Inistitue OF IT",
              period: "2019 - 2024",
              description: "Diploma with honors. Focused on Networking and Database Systems. Capstone project involved building a distributed task management system."
            },
            {
              icon: "school",
              title: "BSC Computer Science",
              company: "South Western University",
              period: "2019 - 2023",
              description: "Graduated with honors. Focused on Software Engineering and Database Systems. Capstone project involved building a distributed task management system."
            }
          ].map((item, index) => (
            <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-background-dark ${item.current ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-700'} shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute left-0 md:static z-10`}>
                <span className={`material-symbols-outlined ${item.current ? 'text-white' : 'text-gray-600 dark:text-gray-300'} text-[16px] font-bold`}>{item.icon}</span>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white dark:bg-surface-dark p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm ml-14 md:ml-0 hover:border-primary/50 transition-colors">
                <div className="flex flex-col sm:flex-row justify-between mb-2 sm:items-center">
                  <h4 className="font-bold text-lg text-gray-800 dark:text-white">{item.title}</h4>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full w-fit mt-1 sm:mt-0 ${item.current ? 'text-primary bg-primary/10' : 'text-gray-500 bg-gray-100 dark:bg-gray-800'}`}>
                    {item.period}
                  </span>
                </div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">{item.company}</p>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;