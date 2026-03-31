import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code, 
  User, 
  GraduationCap, 
  Briefcase, 
  Send, 
  Moon, 
  Sun, 
  Menu, 
  X,
  ChevronRight
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Types ---
interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  link: string;
  image: string;
}

interface Skill {
  name: string;
  level: number;
  category: 'technical' | 'soft';
}

// --- Data ---
const PROJECTS: Project[] = [
  {
    id: 1,
    title: "AI Chat Assistant",
    description: "A modern chat interface powered by Gemini AI, featuring real-time responses and markdown support.",
    tech: ["React", "TypeScript", "Tailwind", "Gemini API"],
    link: "#",
    image: "https://picsum.photos/seed/ai-chat/800/600"
  },
  {
    id: 2,
    title: "E-commerce Platform",
    description: "A fully responsive online store with product filtering, cart management, and secure checkout.",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    link: "#",
    image: "https://picsum.photos/seed/ecommerce/800/600"
  },
  {
    id: 3,
    title: "Portfolio Website",
    description: "A premium personal portfolio built with React and Framer Motion for smooth animations.",
    tech: ["React", "Framer Motion", "Tailwind CSS"],
    link: "#",
    image: "https://picsum.photos/seed/portfolio/800/600"
  },
  {
    id: 4,
    title: "Task Management App",
    description: "A productivity tool for managing daily tasks with drag-and-drop functionality and local storage.",
    tech: ["React", "Dnd-kit", "Local Storage"],
    link: "#",
    image: "https://picsum.photos/seed/tasks/800/600"
  }
];

const SKILLS: Skill[] = [
  { name: "HTML/CSS", level: 90, category: 'technical' },
  { name: "JavaScript", level: 85, category: 'technical' },
  { name: "React", level: 80, category: 'technical' },
  { name: "Tailwind CSS", level: 85, category: 'technical' },
  { name: "AI Tools", level: 75, category: 'technical' },
  { name: "Communication", level: 95, category: 'soft' },
  { name: "Problem Solving", level: 90, category: 'soft' },
  { name: "Creativity", level: 85, category: 'soft' },
  { name: "Teamwork", level: 90, category: 'soft' },
];

// --- Components ---

const Navbar = ({ darkMode, toggleDarkMode }: { darkMode: boolean; toggleDarkMode: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300 px-6 py-4",
      scrolled ? "bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md shadow-sm" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="#" className="text-2xl font-display font-bold tracking-tighter">
          AKHIL<span className="text-blue-500">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium hover:text-blue-500 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center space-x-4">
          <button onClick={toggleDarkMode} className="p-2">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="p-2">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 p-6 md:hidden"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) => (
  <div className="mb-12">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-4xl font-display font-bold mb-4"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-zinc-500 dark:text-zinc-400 max-w-2xl"
      >
        {subtitle}
      </motion.p>
    )}
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: 60 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2, duration: 0.8 }}
      className="h-1 bg-blue-500 mt-4"
    />
  </div>
);

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans selection:bg-blue-500/30">
      <Navbar darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />

      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden px-6">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-700" />
          </div>

          <div className="relative z-10 max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-1.5 mb-6 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm font-medium"
            >
              Available for new opportunities
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-6"
            >
              Hi, I'm <span className="text-blue-500">Akhil</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl md:text-2xl text-zinc-600 dark:text-zinc-400 mb-8 max-w-2xl mx-auto leading-relaxed"
            >
              Second Semester Student at <span className="text-zinc-900 dark:text-zinc-100 font-semibold">Om Sterling Global University</span>. 
              Passionate about technology, creativity, and building digital experiences.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a 
                href="#projects" 
                className="w-full sm:w-auto px-8 py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-xl font-semibold hover:scale-105 transition-transform flex items-center justify-center gap-2"
              >
                View Portfolio <ChevronRight size={18} />
              </a>
              <a 
                href="#contact" 
                className="w-full sm:w-auto px-8 py-4 bg-transparent border border-zinc-200 dark:border-zinc-800 rounded-xl font-semibold hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
              >
                Contact Me
              </a>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <div className="w-6 h-10 border-2 border-zinc-300 dark:border-zinc-700 rounded-full flex justify-center p-1">
              <div className="w-1 h-2 bg-zinc-400 dark:bg-zinc-600 rounded-full" />
            </div>
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
          <SectionHeading subtitle="Get to know me better, my academic background, and what drives me.">
            About Me
          </SectionHeading>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-square rounded-3xl overflow-hidden"
            >
              <img 
                src="https://picsum.photos/seed/akhil-profile/800/800" 
                alt="Akhil" 
                className="object-cover w-full h-full"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay" />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-display font-bold">A Student with a Vision</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Currently in my second semester at Om Sterling Global University, I am deeply immersed in the world of computer science and technology. My journey started with a simple curiosity about how things work on the web, which has now evolved into a dedicated pursuit of excellence in tech and creative fields.
              </p>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                My career goals are centered around mastering AI, web development, and creating impactful digital solutions. I believe in the power of continuous learning and am always looking for new challenges that push my creative and technical boundaries.
              </p>
              
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
                  <div className="text-blue-500 mb-2"><GraduationCap size={24} /></div>
                  <div className="font-bold">Education</div>
                  <div className="text-sm text-zinc-500">OSGU Student</div>
                </div>
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
                  <div className="text-blue-500 mb-2"><Briefcase size={24} /></div>
                  <div className="font-bold">Interests</div>
                  <div className="text-sm text-zinc-500">AI & Web Dev</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 px-6 bg-zinc-50 dark:bg-zinc-900/50">
          <div className="max-w-7xl mx-auto">
            <SectionHeading subtitle="My technical toolkit and interpersonal strengths that I bring to every project.">
              Skills & Expertise
            </SectionHeading>
            
            <div className="grid md:grid-cols-2 gap-16">
              {/* Technical Skills */}
              <div>
                <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
                  <Code className="text-blue-500" /> Technical Skills
                </h3>
                <div className="space-y-6">
                  {SKILLS.filter(s => s.category === 'technical').map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-zinc-500 text-sm">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full bg-blue-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Soft Skills */}
              <div>
                <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
                  <User className="text-blue-500" /> Soft Skills
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {SKILLS.filter(s => s.category === 'soft').map((skill) => (
                    <motion.div 
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      className="p-6 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 text-center"
                    >
                      <div className="text-3xl font-display font-bold text-blue-500 mb-2">{skill.level}%</div>
                      <div className="font-medium">{skill.name}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
          <SectionHeading subtitle="A selection of my recent work, ranging from web apps to creative experiments.">
            Featured Projects
          </SectionHeading>
          
          <div className="grid md:grid-cols-2 gap-8">
            {PROJECTS.map((project, index) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-zinc-50 dark:bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-100 dark:border-zinc-800"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map(t => (
                      <span key={t} className="px-3 py-1 bg-white dark:bg-zinc-950 text-xs font-medium rounded-full border border-zinc-100 dark:border-zinc-800">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-2">{project.title}</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 mb-6 line-clamp-2">
                    {project.description}
                  </p>
                  <a 
                    href={project.link}
                    className="inline-flex items-center gap-2 text-blue-500 font-semibold hover:gap-3 transition-all"
                  >
                    View Project <ExternalLink size={16} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-24 px-6 bg-zinc-900 text-white">
          <div className="max-w-7xl mx-auto">
            <SectionHeading subtitle="My academic journey and current studies.">
              Education
            </SectionHeading>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative p-8 md:p-12 rounded-3xl bg-zinc-800 border border-zinc-700 overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <GraduationCap size={120} />
              </div>
              
              <div className="relative z-10">
                <div className="inline-block px-4 py-1 bg-blue-500 text-white text-xs font-bold rounded-full mb-6 uppercase tracking-widest">
                  Current
                </div>
                <h3 className="text-3xl font-display font-bold mb-2">Om Sterling Global University</h3>
                <p className="text-xl text-zinc-400 mb-6">Bachelor of Computer Science / Technology</p>
                
                <div className="flex flex-wrap gap-8">
                  <div>
                    <div className="text-sm text-zinc-500 uppercase tracking-wider mb-1">Semester</div>
                    <div className="text-lg font-bold">Second Semester</div>
                  </div>
                  <div>
                    <div className="text-sm text-zinc-500 uppercase tracking-wider mb-1">Location</div>
                    <div className="text-lg font-bold">Hisar, Haryana</div>
                  </div>
                  <div>
                    <div className="text-sm text-zinc-500 uppercase tracking-wider mb-1">Duration</div>
                    <div className="text-lg font-bold">2025 - Present</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6 max-w-7xl mx-auto">
          <SectionHeading subtitle="Have a project in mind or just want to say hi? Feel free to reach out!">
            Get In Touch
          </SectionHeading>
          
          <div className="grid md:grid-cols-2 gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-display font-bold mb-6">Contact Information</h3>
              <p className="text-zinc-600 dark:text-zinc-400 mb-8">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-zinc-500">Email</div>
                    <div className="font-bold">akhilsamtiya3@gmail.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                    <Linkedin size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-zinc-500">LinkedIn</div>
                    <div className="font-bold">linkedin.com/in/akhil</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                    <Github size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-zinc-500">GitHub</div>
                    <div className="font-bold">github.com/akhil</div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.form 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Message</label>
                <textarea 
                  rows={5}
                  placeholder="Your message here..."
                  className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-blue-500 text-white rounded-xl font-bold hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
              >
                Send Message <Send size={18} />
              </button>
            </motion.form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-zinc-100 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xl font-display font-bold tracking-tighter">
            AKHIL<span className="text-blue-500">.</span>
          </div>
          <div className="text-zinc-500 text-sm">
            © 2026 Akhil | Powered by Akhil
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"><Github size={20} /></a>
            <a href="#" className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"><Mail size={20} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
