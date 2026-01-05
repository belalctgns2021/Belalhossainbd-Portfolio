import React, { useState } from 'react';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="w-full py-6 px-6 md:px-12 lg:px-24 flex justify-between items-center z-50 fixed top-0 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800/50">
      <div className="flex items-center">
        <button onClick={() => scrollToSection('#home')}>
          <h1 className="text-xl md:text-2xl font-bold tracking-wide cursor-pointer">Belal Hossain</h1>
        </button>
      </div>
      
      <nav className="hidden md:flex space-x-8 text-sm md:text-base font-medium text-gray-600 dark:text-gray-300">
        {navigation.map((item) => (
          <button
            key={item.name}
            onClick={() => scrollToSection(item.href)}
            className="nav-link hover:text-primary transition-colors cursor-pointer"
          >
            {item.name}
          </button>
        ))}
      </nav>
      
      <button 
        className="md:hidden text-gray-800 dark:text-white focus:outline-none"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path 
            d="M4 6h16M4 12h16M4 18h16" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="2"
          />
        </svg>
      </button>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-t border-gray-200 dark:border-gray-800 md:hidden">
          <nav className="flex flex-col space-y-4 p-6">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="text-gray-600 dark:text-gray-300 hover:text-primary transition-colors text-left"
              >
                {item.name}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;