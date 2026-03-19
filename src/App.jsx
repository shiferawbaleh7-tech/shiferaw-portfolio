import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Github, Linkedin, Mail, ExternalLink } from 'lucide-react';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    try {
      const response = await fetch('https://shiferaw-portfolio-api.onrender.com/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.ok) {
        setStatus({ success: true, message: data.message });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus({ success: false, message: data.message || 'Something went wrong' });
      }
    } catch {
      setStatus({ success: false, message: 'Failed to connect to server' });
    } finally {
      setSending(false);
    }
  };

  const projects = [
    {
      id: 1,
      title: "Food Order App",
      desc: "Full-featured food delivery platform with cart, real-time order tracking & beautiful UI.",
      tech: ["React", "Tailwind", "Framer Motion"],
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600",
      link: "#", github: "#"
    },
    {
      id: 2,
      title: "E-Commerce Store",
      desc: "Modern online shopping website with product filtering, wishlist and checkout simulation.",
      tech: ["React", "Tailwind", "Context API"],
      image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600",
      link: "#", github: "#"
    },
    {
      id: 3,
      title: "University Management System",
      desc: "Student & course management dashboard built with Python Flask + React frontend.",
      tech: ["Python", "Flask", "React"],
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600",
      link: "#", github: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-md z-50 border-b dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-blue-600">Shiferaw</h1>
          <div className="hidden md:flex gap-8">
            {['Home','About','Skills','Projects','Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-blue-600 transition">{item}</a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setDarkMode(!darkMode)} className="p-3 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800">
              {darkMode ? '☀️' : '🌙'}
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="min-h-screen flex items-center pt-20 bg-gradient-to-br from-blue-700 to-indigo-800 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.h1 initial={{ opacity:0, y:50 }} animate={{ opacity:1, y:0 }} className="text-6xl md:text-7xl font-bold mb-6">
            Hi, I'm Shiferaw Baleh Addis
          </motion.h1>
          <p className="text-3xl mb-8 text-yellow-300">Management & Computer Science Student</p>
          <p className="max-w-2xl mx-auto text-xl opacity-90 mb-12">
            Building beautiful, interactive web experiences with React, Tailwind and Python.
          </p>
          <div className="flex gap-4 justify-center">
            <a href="#projects" className="bg-white text-blue-700 px-10 py-4 rounded-full font-semibold hover:bg-yellow-300 transition">View Projects</a>
            <a href="#contact" className="border-2 border-white px-10 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-700 transition">Contact Me</a>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 max-w-7xl mx-auto px-6">
        <h2 className="text-5xl font-bold text-center mb-16">My Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map(project => (
            <motion.div
              key={project.id}
              whileHover={{ y: -15, scale: 1.03 }}
              onClick={() => setSelectedProject(project)}
              className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-xl cursor-pointer"
            >
              <img src={project.image} alt={project.title} className="w-full h-56 object-cover" />
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-3">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map(t => <span key={t} className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-4 py-1 rounded-full text-sm">{t}</span>)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-gray-100 dark:bg-gray-900">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-12">Get In Touch</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <input type="text" placeholder="Your Name" value={formData.name} onChange={e => setFormData({...formData, name:e.target.value})} required className="w-full p-5 rounded-2xl border dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
            <input type="email" placeholder="Your Email" value={formData.email} onChange={e => setFormData({...formData, email:e.target.value})} required className="w-full p-5 rounded-2xl border dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
            <textarea rows="6" placeholder="Your Message..." value={formData.message} onChange={e => setFormData({...formData, message:e.target.value})} required className="w-full p-5 rounded-2xl border dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 py-5 rounded-2xl text-white font-bold text-lg transition">
              {sending ? 'Sending...' : 'Send Message'}
            </button>
            {status && (
              <div className={`p-4 rounded-xl ${status.success ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {status.message}
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center bg-gray-900 text-gray-400">
        <p>© 2026 Shiferaw Baleh Addis • Built with React & Tailwind CSS</p>
      </footer>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-6" onClick={() => setSelectedProject(null)}>
          <motion.div initial={{ scale:0.8, opacity:0 }} animate={{ scale:1, opacity:1 }} className="bg-white dark:bg-gray-800 max-w-2xl w-full rounded-3xl p-10" onClick={e => e.stopPropagation()}>
            <h2 className="text-4xl font-bold mb-6">{selectedProject.title}</h2>
            <img src={selectedProject.image} alt={selectedProject.title} className="rounded-2xl mb-8 w-full"/>
            <p className="text-lg mb-8">{selectedProject.desc}</p>
            <div className="flex gap-4">
              <a href={selectedProject.github} target="_blank" className="flex-1 bg-gray-900 text-white py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-gray-800 transition"><Github size={20}/> GitHub</a>
              <a href={selectedProject.link} target="_blank" className="flex-1 bg-blue-600 text-white py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-blue-700 transition">Live Demo <ExternalLink size={20}/></a>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
export default App;