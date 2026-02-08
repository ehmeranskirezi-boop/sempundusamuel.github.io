
import React, { useState, useEffect } from 'react';
import { 
  Menu, X, ArrowRight, Github, Mail, Linkedin, 
  ExternalLink, Download, ChevronUp, Cpu, Terminal, 
  Code, MessageSquare, GraduationCap, Target, Brain, Languages
} from 'lucide-react';
import { SectionHeader } from './components/SectionHeader';
import { SkillCard } from './components/SkillCard';
import { AIAssistant } from './components/AIAssistant';
import { NAV_LINKS, SKILLS, SOFT_SKILLS, PROJECTS, ICONS, EDUCATION, CAREER_OBJECTIVE } from './constants';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
      const sections = ['about', 'skills', 'projects', 'resume', 'ai-chat', 'contact'];
      const scrollPos = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPos >= element.offsetTop && scrollPos < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-blue-500/30 overflow-x-hidden bg-[#020617]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 glass border-b border-white/5">
        <div className="container mx-auto px-6 h-20 flex justify-between items-center">
          <a href="#" className="text-xl md:text-2xl font-black text-white flex items-center gap-2 group">
            <div className="bg-blue-600 text-white p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
              <Cpu size={24} />
            </div>
            <span className="tracking-tighter uppercase">
              SEMPUNDU<span className="text-blue-500">.</span>SAMUEL
            </span>
          </a>

          <div className="hidden lg:flex gap-8 items-center">
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold tracking-wide transition-all hover:text-blue-400 ${
                  activeSection === link.href.substring(1) ? 'text-blue-400' : 'text-slate-400'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a 
              href="cv.pdf" 
              download
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-5 py-2 rounded-full text-sm font-bold border border-slate-700 transition-all"
            >
              <Download size={16} /> CV PDF
            </a>
          </div>

          <button 
            className="lg:hidden text-white p-2 hover:bg-white/5 rounded-lg transition-colors" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        <div className={`lg:hidden glass fixed inset-0 top-20 z-40 transition-all duration-300 transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col p-8 gap-6 h-full">
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-bold text-slate-200 hover:text-blue-400 border-b border-white/5 pb-4"
              >
                {link.label}
              </a>
            ))}
            <a 
              href="cv.pdf"
              download
              className="mt-4 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white p-4 rounded-xl font-bold transition-all"
            >
              <Download size={20} /> Download CV
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-40 pb-20 md:pt-60 md:pb-40 relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-[0.2em] mb-8">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              Student & Developer
            </div>
            <h1 className="text-5xl md:text-8xl font-black text-white leading-[1.1] mb-8">
              Logic Meets <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400">Architecture.</span>
            </h1>
            <p className="text-lg md:text-2xl text-slate-400 mb-10 max-w-2xl leading-relaxed">
              Growing into a professional IT specialist through dedication to 
              <span className="text-white font-semibold"> efficient, secure, and reliable </span> technology solutions.
            </p>
            <div className="flex flex-wrap gap-4 items-center">
              <a 
                href="#resume" 
                className="bg-blue-600 hover:bg-blue-500 text-white px-8 md:px-10 py-4 md:py-5 rounded-2xl font-black text-lg flex items-center gap-3 transition-all transform hover:scale-105 shadow-2xl shadow-blue-900/40"
              >
                View CV <ArrowRight size={22} />
              </a>
              <a href="https://github.com/sempundu-samuel" target="_blank" className="p-4 bg-slate-900/50 hover:bg-slate-800 text-slate-400 hover:text-white rounded-2xl transition-all border border-slate-800">
                <Github size={24} />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="py-24 md:py-32 relative bg-slate-900/20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
            <div className="relative group order-2 lg:order-1">
              <div className="absolute -inset-4 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-[2rem] blur opacity-20 group-hover:opacity-40 transition duration-700"></div>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-slate-800 border border-slate-700 shadow-2xl">
                 <img 
                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1470&auto=format&fit=crop" 
                    alt="System Architecture" 
                    className="w-full h-full object-cover mix-blend-overlay opacity-60 grayscale"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                 <div className="absolute bottom-10 left-10">
                    <div className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tighter">Sempundu Samuel</div>
                    <div className="text-base md:text-lg text-blue-400 font-bold uppercase tracking-widest">IT / ICT Field</div>
                 </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <SectionHeader 
                title="Career Objective" 
              />
              <div className="space-y-6 text-slate-400 leading-relaxed text-lg">
                <p className="p-6 bg-slate-900/50 border-l-4 border-blue-500 rounded-r-2xl italic text-slate-300">
                  "{CAREER_OBJECTIVE}"
                </p>
                <p>
                  I specialize in software development and ICT-related technologies, with a particular focus on the synergy between <span className="text-white font-medium">hardware fundamentals</span> and <span className="text-white font-medium">high-level code</span>.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-4 bg-slate-900/40 rounded-xl border border-white/5">
                    <Brain size={20} className="text-blue-500" />
                    <span className="text-sm font-bold text-slate-200">Logical Thinking</span>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-slate-900/40 rounded-xl border border-white/5">
                    <Languages size={20} className="text-blue-500" />
                    <span className="text-sm font-bold text-slate-200">Fluent English</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <SectionHeader 
            title="Technical Skills" 
            subtitle="My core competencies in programming and systems."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILLS.map((skill, i) => (
              <SkillCard key={i} skill={skill} />
            ))}
          </div>

          <div className="mt-20">
            <h3 className="text-xl font-black text-white mb-10 flex items-center gap-3 uppercase tracking-widest text-center justify-center">
              <span className="h-px w-12 bg-slate-800"></span>
              Soft Skills & Attributes
              <span className="h-px w-12 bg-slate-800"></span>
            </h3>
            <div className="flex flex-wrap justify-center gap-6">
              {SOFT_SKILLS.map((skill, i) => {
                const Icon = skill.icon;
                return (
                  <div key={i} className="flex items-center gap-3 bg-slate-900/50 px-6 py-4 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all">
                    <Icon size={20} className="text-blue-400" />
                    <span className="text-sm font-bold text-slate-200">{skill.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 md:py-32 bg-slate-950">
        <div className="container mx-auto px-6">
          <SectionHeader 
            title="Practical Projects" 
            subtitle="Demonstrating applied knowledge in architecture and development."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {PROJECTS.map((project, i) => {
              const Icon = ICONS[project.icon as keyof typeof ICONS];
              return (
                <div key={i} className="group bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden hover:border-blue-500/50 transition-all">
                  <div className="h-48 md:h-56 bg-slate-800/30 flex items-center justify-center group-hover:bg-blue-600/10 transition-colors">
                    <div className="p-6 md:p-8 bg-slate-950 rounded-2xl border border-white/5 shadow-2xl relative">
                       <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                       <Icon size={40} className="text-blue-500 relative z-10" />
                    </div>
                  </div>
                  <div className="p-8 md:p-10">
                    <h3 className="text-xl md:text-2xl font-black text-white mb-4 group-hover:text-blue-400 transition-colors">{project.title}</h3>
                    <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-8">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                       {project.tags.map(tag => (
                         <span key={tag} className="px-2.5 py-1 bg-slate-950 text-blue-400 text-[10px] font-black uppercase tracking-widest rounded-lg border border-white/5">
                           {tag}
                         </span>
                       ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <SectionHeader 
            title="Professional CV" 
            subtitle="Academic background and personal declaration."
          />
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-black text-white mb-8 flex items-center gap-3">
                  <GraduationCap className="text-blue-500" /> Education
                </h3>
                <div className="space-y-6">
                  {EDUCATION.map((edu, i) => (
                    <div key={i} className="relative pl-8 border-l-2 border-slate-800 hover:border-blue-500 transition-colors py-2">
                      <div className="absolute left-[-9px] top-4 w-4 h-4 bg-slate-950 border-2 border-blue-500 rounded-full"></div>
                      <div className="text-blue-400 font-bold text-sm mb-1">{edu.period}</div>
                      <h4 className="text-xl font-bold text-white">{edu.degree}</h4>
                      <p className="text-slate-400 font-medium mb-2">{edu.institution}</p>
                      <p className="text-slate-500 text-sm leading-relaxed">{edu.description}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-8 bg-slate-900 border border-slate-800 rounded-3xl">
                <h3 className="text-xl font-black text-white mb-4 uppercase tracking-widest">Declaration</h3>
                <p className="text-slate-400 text-sm italic leading-relaxed">
                  "I declare that the information provided above is true and correct to the best of my knowledge."
                </p>
                <div className="mt-6 flex items-center justify-between">
                   <div className="text-white font-black text-lg">Sempundu Samuel</div>
                   <div className="text-slate-600 text-[10px] uppercase font-bold tracking-widest">2026 Portfolio</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-900/20 to-slate-900 border border-blue-500/20 rounded-3xl p-10 flex flex-col justify-center items-center text-center">
               <div className="w-20 h-20 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-400 mb-8 border border-blue-500/20">
                  <Download size={36} />
               </div>
               <h3 className="text-3xl font-black text-white mb-4">Export CV Content</h3>
               <p className="text-slate-400 mb-10 max-w-sm">
                  The information on this page is formatted for professional review. Download the PDF version for your records.
               </p>
               <a 
                 href="cv.pdf" 
                 download
                 className="w-full bg-blue-600 hover:bg-blue-500 text-white py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-[1.02] shadow-xl shadow-blue-900/20"
               >
                 Download CV (PDF)
               </a>
            </div>
          </div>
        </div>
      </section>

      {/* AI Assistant */}
      <section id="ai-chat" className="py-24 md:py-32 bg-slate-950">
        <div className="container mx-auto px-6 text-center">
          <SectionHeader title="Samuel AI Assistant" />
          <p className="text-slate-400 max-w-2xl mx-auto text-lg mb-16">
            Ask my virtual twin about my projects, coding skills, or career goals.
          </p>
          <AIAssistant />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto glass rounded-[3rem] p-10 md:p-20 text-center">
            <h2 className="text-3xl md:text-6xl font-black text-white mb-8 tracking-tight">Connect with Me</h2>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 mb-10">
              <a href="mailto:your@email.com" className="flex items-center gap-4 text-slate-200 bg-slate-900 px-6 py-4 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all w-full md:w-auto justify-center">
                <Mail size={20} className="text-blue-400" />
                <span className="font-bold">your@email.com</span>
              </a>
              <a href="https://github.com/yourusername" target="_blank" className="flex items-center gap-4 text-slate-200 bg-slate-900 px-6 py-4 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all w-full md:w-auto justify-center">
                <Github size={20} className="text-blue-400" />
                <span className="font-bold">github.com/yourusername</span>
              </a>
            </div>
            <p className="text-slate-500 text-sm uppercase tracking-[0.2em] font-bold italic">Ready to develop efficient solutions.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-slate-950">
        <div className="container mx-auto px-6 text-center">
            <div className="text-2xl font-black text-white mb-4 uppercase">SEMPUNDU<span className="text-blue-500">.</span>SAMUEL</div>
            <p className="text-slate-600 text-xs tracking-widest uppercase font-bold">© 2026 Crafted with Passion & Logic</p>
        </div>
      </footer>

      {/* Scroll to Top */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-6 right-6 md:bottom-10 md:right-10 p-3 md:p-4 bg-blue-600 text-white rounded-full shadow-2xl transition-all duration-300 transform ${showScrollTop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'} z-50`}
      >
        <ChevronUp size={24} />
      </button>
    </div>
  );
};

export default App;
