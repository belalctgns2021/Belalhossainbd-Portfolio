import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import ThemeToggle from './components/ThemeToggle';

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-gray-800 dark:text-white font-sans transition-colors duration-300 min-h-screen flex flex-col overflow-x-hidden">
      <Header />
      <main className="pt-20"> {/* Add padding-top to account for fixed header */}
        <Home />
      </main>
      <ThemeToggle darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
    </div>
  );
}

export default App;