import React from 'react';
import About from './About';
import Projects from './Projects';
import Contact from './Contact';


const Home = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section id="home" className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 relative py-12 md:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto w-full">
          <div className="order-2 lg:order-1 space-y-4 md:space-y-6 z-10">
            <h2 className="text-4xl md:text-5xl font-bold">
              Hello<span className="text-primary">.</span>
            </h2>
            <div className="flex items-center space-x-4">
              <div className="h-[2px] w-12 bg-primary"></div>
              <span className="text-xl md:text-2xl font-medium text-gray-600 dark:text-gray-300">I'm Belal Hossain</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Frontend  <br/>Developer
            </h1>
            <div className="pt-6 flex flex-wrap gap-4">
              <a 
                href="#contact"
                className="bg-primary text-white font-medium py-3 px-8 rounded hover:bg-opacity-90 transition-transform hover:-translate-y-1 shadow-lg shadow-primary/30"
              >
                Got a project?
              </a>
              <button className="bg-transparent border border-gray-400 dark:border-gray-500 text-gray-800 dark:text-white font-medium py-3 px-8 rounded hover:border-primary hover:text-primary dark:hover:border-primary dark:hover:text-primary transition-colors">
                My resume
              </button>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 relative flex justify-center items-center h-[400px] md:h-[500px] lg:h-[600px]">
            <div className="absolute w-[300px] h-[300px] md:w-[450px] md:h-[450px] rounded-full border-2 border-primary/20 dark:border-primary/40 bg-gradient-to-b from-primary/10 to-transparent"></div>
            <div className="absolute w-[340px] h-[340px] md:w-[500px] md:h-[500px] rounded-full border-t-4 border-r-4 border-l-2 border-b-0 border-primary opacity-30 transform -rotate-12"></div>
            
            <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 md:-translate-x-12 opacity-50 hidden md:block">
              <svg fill="none" height="80" viewBox="0 0 40 80" width="40">
                <path d="M30 10 L10 40 L30 70" stroke="#FF6F59" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
                <path d="M50 10 L30 40 L50 70" stroke="#FF6F59" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5" strokeWidth="2"/>
              </svg>
            </div>
            
            <div className="relative z-10 mt-8 md:mt-0">
              <img 
                alt="Jensen Omega - Software Developer" 
                className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-cover rounded-full border-4 border-background-light dark:border-background-dark shadow-2xl relative z-10" 
                src="https://i.postimg.cc/3Jrpjmkn/Gemini-Generated-Image-f0w5zof0w5zof0w5.png"
              />
            </div>
            
            <div className="absolute right-0 bottom-10 transform translate-x-4 md:translate-x-12 opacity-50 hidden md:block">
              <svg fill="none" height="60" viewBox="0 0 60 60" width="60">
                <path d="M10 10 L40 30 L10 50" stroke="#FF6F59" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="w-full bg-transparent py-8 mt-12 border-t border-gray-200 dark:border-gray-800/50">
          <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-wrap justify-center md:justify-between items-center gap-6 md:gap-8 text-gray-400 dark:text-gray-600 font-bold text-lg md:text-xl uppercase tracking-wider select-none">
            <span className="hover:text-primary transition-colors cursor-default">HTML5</span>
            <span className="hover:text-primary transition-colors cursor-default">CSS</span>
            <span className="hover:text-primary transition-colors cursor-default">Javascript</span>
            <span className="hover:text-primary transition-colors cursor-default">Node.js</span>
            <span className="hover:text-primary transition-colors cursor-default">React</span>
            <span className="hover:text-primary transition-colors cursor-default">Git</span>
            <span className="hover:text-primary transition-colors cursor-default">Github</span>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen py-16">
        <About />
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen py-16">
        <Projects />
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen py-16">
        <Contact />
      </section>
    </div>
  );
};

export default Home;