import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="w-full">
      <div className="flex-grow flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl w-full mx-auto">
          <div className="mb-12 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4 text-slate-900 dark:text-white">
              Get in Touch
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
              Have a project in mind, a question about my work, or just want to say hi? 
              Drop me a message below and I'll get back to you as soon as possible.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-7 bg-white dark:bg-[#182634] rounded-xl border border-slate-200 dark:border-slate-700/50 p-6 md:p-8 shadow-sm">
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <label className="flex flex-col flex-1 gap-2">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Name</span>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full rounded-lg bg-slate-50 dark:bg-[#101922] border border-slate-300 dark:border-slate-700 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-slate-400 text-slate-900 dark:text-white"
                      placeholder="Jane Doe"
                      required
                    />
                  </label>
                  <label className="flex flex-col flex-1 gap-2">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Email Address</span>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full rounded-lg bg-slate-50 dark:bg-[#101922] border border-slate-300 dark:border-slate-700 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-slate-400 text-slate-900 dark:text-white"
                      placeholder="jane@example.com"
                      required
                    />
                  </label>
                </div>
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Subject</span>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full rounded-lg bg-slate-50 dark:bg-[#101922] border border-slate-300 dark:border-slate-700 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-slate-400 text-slate-900 dark:text-white"
                    placeholder="Project Inquiry"
                    required
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Message</span>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full rounded-lg bg-slate-50 dark:bg-[#101922] border border-slate-300 dark:border-slate-700 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none placeholder:text-slate-400 text-slate-900 dark:text-white"
                    placeholder="Tell me about your project..."
                    rows="6"
                    required
                  />
                </label>
                <button
                  type="submit"
                  className="mt-2 inline-flex items-center justify-center gap-2 bg-primary hover:bg-blue-600 text-white font-semibold py-3.5 px-6 rounded-lg transition-all active:scale-[0.98] shadow-lg shadow-blue-500/20"
                >
                  <span>Send Message</span>
                  <span className="material-symbols-outlined text-xl">send</span>
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              <div className="flex flex-col gap-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Contact Information</h3>
                
                <a
                  href="mailto:hello@devportfolio.com"
                  className="group flex items-start gap-4 p-4 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-primary/50 dark:hover:border-primary/50 transition-all"
                >
                  <div className="bg-primary/10 dark:bg-primary/20 p-3 rounded-lg text-primary group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined">mail</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Email Me</p>
                    <p className="text-base font-semibold text-slate-900 dark:text-white">belalctgns2021@gmail.com</p>
                  </div> 
                   <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Call Me</p>
                    <p className="text-base font-semibold text-slate-900 dark:text-white">0178978-4008</p>
                  </div>
                </a>
                

                <div className="flex items-start gap-4 p-4 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10">
                  <div className="bg-primary/10 dark:bg-primary/20 p-3 rounded-lg text-primary">
                    <span className="material-symbols-outlined">location_on</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Location</p>
                    <p className="text-base font-semibold text-slate-900 dark:text-white">Chittagong Bangladesh</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Connect with me</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: "code", label: "GitHub", href: "https://github.com/belalctgns2021" },
                    { icon: "work", label: "LinkedIn", href: "https://www.linkedin.com/in/belal-hossain-30493116b/" },
                    { icon: "flutter_dash", label: "Facebook / Meta", href: "https://www.facebook.com/belal.hossain.ctgns21/" },
                    { icon: "chat", label: "Wechat", href: "wechat/belalctgns21" }
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10 transition-colors group"
                    >
                      <span className="material-symbols-outlined text-slate-600 dark:text-slate-300 group-hover:text-primary">
                        {social.icon}
                      </span>
                      <span className="font-medium text-slate-700 dark:text-slate-200">{social.label}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-auto h-40 w-full rounded-xl overflow-hidden relative border border-slate-200 dark:border-white/10">
                <img
                  alt="City skyline view of San Francisco with Golden Gate bridge"
                  className="w-full h-full object-cover opacity-60 hover:opacity-80 transition-opacity"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuKMRYNyaYNm9aDI5nVQC66RZA1boQxzcC9uWH96UPvyRMCE9DZpzBt0mvv2jkgRg3oknNzquFJTl8WvgJLDTl2rtRUoniC_G_zkqj0eAlvCXV2cIRgjmFRooajIvp86z2h13DkNU3YMkhsulSswMAXvmQ-Y_4hoT0N_UF5PLJjy5bVihUirYUSYkgVnI1zJVO5eyvdgyZINUa8d-8tEvVHxRyuRz1hyLJTD7RNaBgnrpgYETpUozs2TwjJAGNVEDw5oB_c1JZSQ4"
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="bg-background-dark/80 backdrop-blur text-white px-3 py-1 rounded-full text-xs font-medium border border-white/20">
                    Based in Bangladesh
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark py-8 mt-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 dark:text-slate-400 text-sm md:order-1 order-3">
            © 2025 Belal Hossain. All rights reserved.
          </p>
          
          <div className="flex items-center gap-4 md:order-2 order-1">
            {[
              {
                label: "GitHub",
                href: "https://github.com/belalctgns2021",
                icon: "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z",
                hoverColor: "hover:bg-slate-900 hover:border-slate-900 hover:text-white dark:hover:bg-white dark:hover:border-white dark:hover:text-slate-900"
              },
              {
                label: "LinkedIn",
                href: "https://www.linkedin.com/in/belal-hossain-30493116b/",
                icon: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
                hoverColor: "hover:bg-[#0077b5] hover:border-[#0077b5] hover:text-white"
              },
              {
                label: "Facebook",
                href: "https://www.facebook.com/belal.hossain.ctgns21/",
                icon: "M13.6823 10.6218L20.2391 3H18.6854L12.9921 9.61788L8.44486 3H3.2002L10.0765 13.0074L3.2002 21H4.75404L10.7663 14.0113L15.5685 21H20.8131L13.6819 10.6218H13.6823ZM11.5541 13.0956L10.8574 12.0991L5.31391 4.16971H7.70053L12.1742 10.5689L12.8709 11.5655L18.6861 19.8835H16.2995L11.5541 13.096V13.0956Z",
                hoverColor: "hover:bg-black hover:border-black hover:text-white dark:hover:bg-white dark:hover:border-white dark:hover:text-black"
              }
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className={`group flex items-center justify-center w-11 h-11 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 ${social.hoverColor} transition-all duration-300 ease-in-out shadow-sm hover:shadow-md hover:-translate-y-0.5`}
              >
                <svg
                  aria-hidden="true"
                  className="w-5 h-5 transition-transform group-hover:scale-110"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path clipRule="evenodd" d={social.icon} fillRule="evenodd" />
                </svg>
              </a>
            ))}
          </div>
          
          <div className="flex gap-6 md:order-3 order-2">
            <a href="#" className="text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contact;