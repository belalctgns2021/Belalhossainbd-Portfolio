import React, { useState } from 'react';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All Projects');

  const filters = [
    'All Projects',
    'Web Development',
    'Mobile Apps',
    'UI/UX Design',
    'Backend Systems'
  ];

  const projects = [
    {
      id: 1,
      title: "E-commerce Dashboard",
      description: "A comprehensive dashboard for managing online stores, featuring real-time analytics, inventory management, and sales reporting visualizations.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCGaixCQHcz-Ewou_ZemgycH8HftAxasvmuswI36TEUmWow6MjA0IpfMMkK71S8f_een44y_2V4txM3p7SmHAfLjaVk8TWc_jydhMmApNaD3_SRHM9H2cFjNc7vavAX1kd650sSv7f_Tz5vlZlrZlU00Rr6kDWxu_H4Uv7g_u7DOxWOekQJNz4GLozEplxf4YYSLoEbYb1rfV5VcqTBOp_eidrbmc68tcn1HoGzGsyr6JEc5kk2Umd1xMO8-cOGB0dGGLM2gOWJKuA",
      tags: ["React", "Node.js", "Tailwind"],
      category: "Web Development"
    },
    {
      id: 2,
      title: "TaskFlow App",
      description: "A collaborative task manager with drag-and-drop functionality, team synchronization, and dark mode support.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCTBLUmyN9wFER6zQz83_6d8yOlkvJoM_nQ6hf_WIm0khHq1AmKA6ge-sMSP77RwSr2XMvBZJtpxipv7oqEqUz08gRqelgeJENBk3Fwo4GCTtxH_UAmkqkajXp9YL4tXsxP9vySiwWIWJi0f_Gy0WiyB9TipC9Xw1FPezUW6j0zjyHZsT7c0s6SHxDcrN2zjN6my94TpMtIyql7vYbfMT7YsgEo-hWPcVIsaIgz035UscmC-vXpoTRTtHcNTX0gpVGivYjv6u5wk4c",
      tags: ["Vue.js", "Firebase", "SCSS"],
      category: "Web Development"
    },
    {
      id: 3,
      title: "Crypto Tracker",
      description: "Real-time cryptocurrency tracking application using CoinGecko API. Features include price charts, portfolio management, and alerts.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA31CXPIqz3KPV7YMuFQ6WXQag1lPOM9y25dzp6UJN6ULY7O5zZZPHWmbfwFMKTvgMwm3tPOfUmwOS10pOynEEWMpfHKAAAqolXyokDY9H3quUwRoT6i5OPE7z6Ulz2b1jLieIbC6rLeUBe8BmXYiwPqOwKVOWoNQ3efwsdNP5FzrTQ2HJMusFhA_oN_ZEW4pUTSrGU07EP25YhcGWdkaB23UmWhCqPAZKyXTOYcTPcawUtU2dGIxCPC7ygle8AxPF1-Je9UhdD--A",
      tags: ["Python", "Django", "PostgreSQL"],
      category: "Backend Systems"
    },
    {
      id: 4,
      title: "Mobile Notes",
      description: "A cross-platform mobile application for taking quick notes with cloud sync capabilities and rich text formatting.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDc3iSb4rvGAh6KEfUnctaJSI47VFEHUfwu4CtNWAHRDWOxOx_Vxtt-VcbK_5UFPLtfew5k_AXKbX0P33xGYug1AkCng_Is12etPeQwflsrp1-f8uhFNFhYSV3BLHXaK40eLeNcnZ8ydpMKTsDAJrb6Vwyzk8_9l22tcKkIqUGQ4KmnDHRuwrqHZqFkhg6N62P1t_tvuwXemy_EyEkG2UllBeueHMQ-nSBvA65GYFASgJfdDSOF6ELygVIsX8eHEofrAh9L1U7m010",
      tags: ["Flutter", "Dart", "Firebase"],
      category: "Mobile Apps"
    },
    {
      id: 5,
      title: "FinTech API Service",
      description: "High-performance backend service for processing financial transactions securely, featuring automated testing and CI/CD pipelines.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsT46dayN6TDgJwA-f5J17srbdwFbSgSdEjXgFFTMyg8H3mWmkO6NOswJIwPCWA9YIeaU_pNsTJBt2sqfcbOvNY_ule1L5HunR0_rfqOMNE6b1rx6VIzsvU-oxcb-wc7YyV-MsverDTj2jF20T3N5ONTuv2Yh0e37F2okSEKWi3Lvbf3y2knEJDBoXcvGepIEuEJ539ggM-3dERaSoCWXw9Dh73v1ZUbBg1MxAMcLeWgoBleV6LIyPa1DHHFGn1Ch1vLAdadYRVOo",
      tags: ["Go", "Docker", "Redis"],
      category: "Backend Systems"
    },
    {
      id: 6,
      title: "Aura Design System",
      description: "An open-source React component library focused on accessibility and dark mode support, complete with documentation.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCTPP0s94ApMFIb8ZYCCENMXbLGA4iYECZVAhHIcoUUinG_YaQheyqFz0rV701VpTS49Cu2_5XIxy7ssLq5MXjK3Z8fZVUWoIlsvkjNyMI48fgwyCFoMeR4bmrJ44NwP8XhICyzPkFimk6dtqmqycTiSWJctZiKAPyk3ZXRl5Xa0EgmNZETO4llV4F5NcLFd_oj2APBiW9diozQ053whd5r_6FTPHLVVyYuZ7Yx4IGxN_hY9vlJoT9f5KTufJIRsj-J32R66HhvJ6M",
      tags: ["TypeScript", "Storybook", "Rollup"],
      category: "UI/UX Design"
    }
  ];

  const getTagColor = (tag) => {
    const colors = {
      React: "bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 ring-blue-700/10 dark:ring-blue-500/20",
      "Node.js": "bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400 ring-green-600/20 dark:ring-green-500/20",
      Tailwind: "bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 ring-cyan-700/10 dark:ring-cyan-500/20",
      "Vue.js": "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 ring-emerald-600/20 dark:ring-emerald-500/20",
      Firebase: "bg-orange-50 dark:bg-orange-500/10 text-orange-700 dark:text-orange-400 ring-orange-600/20 dark:ring-orange-500/20",
      SCSS: "bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-400 ring-purple-700/10 dark:ring-purple-500/20",
      Python: "bg-yellow-50 dark:bg-yellow-500/10 text-yellow-800 dark:text-yellow-400 ring-yellow-600/20 dark:ring-yellow-500/20",
      Django: "bg-slate-50 dark:bg-slate-500/10 text-slate-700 dark:text-slate-400 ring-slate-600/20 dark:ring-slate-500/20",
      PostgreSQL: "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 ring-indigo-700/10 dark:ring-indigo-500/20",
      Flutter: "bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-400 ring-sky-700/10 dark:ring-sky-500/20",
      Dart: "bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 ring-blue-700/10 dark:ring-blue-500/20",
      Go: "bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-400 ring-violet-700/10 dark:ring-violet-500/20",
      Docker: "bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 ring-blue-700/10 dark:ring-blue-500/20",
      Redis: "bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-400 ring-red-600/20 dark:ring-red-500/20",
      TypeScript: "bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 ring-cyan-700/10 dark:ring-cyan-500/20",
      Storybook: "bg-pink-50 dark:bg-pink-500/10 text-pink-700 dark:text-pink-400 ring-pink-700/10 dark:ring-pink-500/20",
      Rollup: "bg-slate-50 dark:bg-slate-500/10 text-slate-700 dark:text-slate-400 ring-slate-600/20 dark:ring-slate-500/20"
    };
    return colors[tag] || "bg-gray-50 dark:bg-gray-500/10 text-gray-700 dark:text-gray-400 ring-gray-600/20 dark:ring-gray-500/20";
  };

  const filteredProjects = activeFilter === 'All Projects' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className="flex-1 flex flex-col items-center px-4 md:px-10 lg:px-40 py-8">
      <div className="w-full max-w-[1200px] flex flex-col gap-8">
        {/* Page Heading */}
        <div className="flex flex-col gap-3 pt-4 pb-2">
          <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em]">My Work</h1>
          <p className="text-slate-600 dark:text-[#90adcb] text-lg font-normal max-w-2xl">
            A curated collection of web applications, open-source tools, and experiments in digital product design.
          </p>
        </div>

        {/* Filters */}
        <div className="flex gap-3 flex-wrap pb-4">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`flex h-9 items-center justify-center gap-x-2 rounded-full px-5 transition-all ${
                activeFilter === filter
                  ? 'bg-primary text-white hover:scale-105 active:scale-95'
                  : 'bg-slate-200 dark:bg-[#223649] text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-[#2a4259]'
              }`}
            >
              <p className="text-sm font-medium">{filter}</p>
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <article key={project.id} className="flex flex-col overflow-hidden rounded-xl bg-card-light dark:bg-card-dark shadow-sm hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 group border border-slate-200 dark:border-slate-800">
              <div 
                className="w-full aspect-video bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                style={{ backgroundImage: `url("${project.image}")` }}
              />
              <div className="flex flex-col flex-1 p-5 gap-4">
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold tracking-tight">{project.title}</h3>
                  <p className="text-slate-600 dark:text-[#90adcb] text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>
                <div className="mt-auto flex flex-col gap-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${getTagColor(tag)}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <button className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-primary h-10 px-4 text-white text-sm font-bold hover:bg-blue-600 transition-colors">
                      <span className="material-symbols-outlined text-[18px]">visibility</span>
                      View Live
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-slate-600 h-10 px-4 text-slate-700 dark:text-slate-300 text-sm font-bold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                      <span className="material-symbols-outlined text-[18px]">code</span>
                      Code
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 rounded-xl bg-gradient-to-r from-blue-900/50 to-slate-900/50 dark:from-blue-900/20 dark:to-slate-800/20 p-8 border border-slate-200 dark:border-slate-800 text-center flex flex-col items-center gap-4">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Interested in working together?</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-lg">I'm currently available for freelance projects and open to new opportunities.</p>
          <button className="flex items-center justify-center gap-2 rounded-lg bg-primary h-10 px-6 text-white text-sm font-bold hover:bg-blue-600 transition-colors mt-2">
            Contact Me
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Projects;