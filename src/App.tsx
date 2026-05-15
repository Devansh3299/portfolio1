import React from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Database, 
  Layout, 
  Server, 
  Award, 
  GraduationCap, 
  ChevronRight,
  Terminal
} from "lucide-react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { DATA } from "./constants";

const SectionTitle = ({ title, subtitle }: { title: string; subtitle?: string; key?: any }) => (
  <div className="mb-12">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-bold mb-4 tracking-tight"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-white/50 max-w-2xl text-lg"
      >
        {subtitle}
      </motion.p>
    )}
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: 80 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2, duration: 0.8 }}
      className="h-1 bg-accent mt-6"
    />
  </div>
);

const SkillCard = ({ title, items, icon: Icon }: { title: string; items: string[]; icon: any; key?: any }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass p-8 rounded-2xl"
  >
    <div className="flex items-center gap-4 mb-6">
      <div className="p-3 rounded-xl bg-accent/10 text-accent">
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
    </div>
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span 
          key={item}
          className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-white/70 hover:border-accent/50 hover:text-white transition-colors"
        >
          {item}
        </span>
      ))}
    </div>
  </motion.div>
);

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  description: string[];
}

const ExperienceCard = ({ exp, index }: { exp: ExperienceItem; index: number; key?: any }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="relative pl-8 pb-12 border-l border-white/10 last:pb-0"
  >
    <div className="absolute left-[-5px] top-0 w-[10px] h-[10px] rounded-full bg-accent shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
    
    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
      <div>
        <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
        <p className="text-accent font-medium">{exp.company}</p>
      </div>
      <span className="text-sm font-mono text-white/40 bg-white/5 px-3 py-1 rounded-full border border-white/10 inline-block w-fit">
        {exp.period}
      </span>
    </div>
    
    <ul className="space-y-3">
      {exp.description.map((item, i) => (
        <li key={i} className="flex gap-3 text-white/60 leading-relaxed">
          <ChevronRight size={18} className="text-accent shrink-0 mt-1" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </motion.div>
);

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen selection:bg-accent selection:text-black">
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-accent z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 px-6 py-6 flex justify-between items-center backdrop-blur-md bg-black/20 border-b border-white/5">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-display font-bold tracking-tighter"
        >
          DB<span className="text-accent">.</span>
        </motion.div>
        <div className="flex gap-8 items-center">
          <motion.a 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            href="#experience" 
            className="text-sm font-medium text-white/60 hover:text-white transition-colors hidden md:block"
          >
            Experience
          </motion.a>
          <motion.a 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            href="#skills" 
            className="text-sm font-medium text-white/60 hover:text-white transition-colors hidden md:block"
          >
            Skills
          </motion.a>
          <motion.a 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            href="#contact" 
            className="px-5 py-2 rounded-full bg-white text-black text-sm font-bold hover:bg-accent hover:text-white transition-all transform hover:scale-105"
          >
            Get in touch
          </motion.a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center section-padding overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent/20 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] -z-10" />
        
        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Available for new opportunities
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-bold mb-8 tracking-tight leading-[0.9]"
          >
            Crafting <span className="text-gradient">Scalable</span> <br />
            Digital Experiences<span className="text-accent">.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-white/60 max-w-2xl mb-12 leading-relaxed"
          >
            I'm <span className="text-white font-medium">{DATA.name}</span>, a {DATA.role} with 2.1+ years of experience building robust full-stack applications.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-6"
          >
            <a 
              href="#experience" 
              className="group flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-accent hover:text-white transition-all"
            >
              View My Work
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <div className="flex items-center gap-4">
              <a href={DATA.linkedin} target="_blank" rel="noreferrer" className="p-4 rounded-full glass hover:bg-white/10 transition-colors">
                <Linkedin size={24} />
              </a>
              <a href={`mailto:${DATA.email}`} className="p-4 rounded-full glass hover:bg-white/10 transition-colors">
                <Mail size={24} />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">Scroll to explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent" />
        </motion.div>
      </section>

      {/* About Section */}
      <section className="section-padding bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square max-w-md mx-auto lg:mx-0"
            >
              <div className="absolute inset-0 bg-accent/20 rounded-3xl rotate-6 -z-10" />
              <div className="absolute inset-0 glass rounded-3xl flex items-center justify-center p-12">
                <Terminal size={120} className="text-accent/40" />
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-4xl font-bold">2.1+</p>
                      <p className="text-xs uppercase tracking-widest text-white/40 font-bold">Years Experience</p>
                    </div>
                    <div className="text-right">
                      <p className="text-4xl font-bold">15+</p>
                      <p className="text-xs uppercase tracking-widest text-white/40 font-bold">Projects Built</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <div>
              <SectionTitle 
                title="About Me" 
                subtitle="A passionate developer focused on performance and user experience."
              />
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-lg text-white/60 leading-relaxed mb-8"
              >
                {DATA.summary}
              </motion.p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="glass p-6 rounded-2xl">
                  <GraduationCap className="text-accent mb-4" size={32} />
                  <h4 className="font-bold mb-2">Education</h4>
                  <p className="text-sm text-white/50">{DATA.education[0].degree}</p>
                  <p className="text-xs text-accent mt-1">{DATA.education[0].institution}</p>
                </div>
                <div className="glass p-6 rounded-2xl">
                  <Award className="text-accent mb-4" size={32} />
                  <h4 className="font-bold mb-2">Achievements</h4>
                  <p className="text-sm text-white/50">Designed Official 15th Anniversary logo for BDCOE</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section-padding">
        <div className="max-w-4xl mx-auto">
          <SectionTitle 
            title="Work Experience" 
            subtitle="My professional journey in software engineering."
          />
          <div className="mt-16">
            {DATA.experience.map((exp, index) => (
              <ExperienceCard key={index} exp={exp} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section-padding bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            title="Technical Arsenal" 
            subtitle="The technologies and tools I use to bring ideas to life."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <SkillCard 
              title="Frontend" 
              items={DATA.skills.frameworks.filter(f => !f.includes('Node') && !f.includes('Spring'))} 
              icon={Layout} 
            />
            <SkillCard 
              title="Backend" 
              items={[...DATA.skills.languages.filter(l => l === 'Node.js' || l === 'Java'), 'Spring Boot', 'Express.js']} 
              icon={Server} 
            />
            <SkillCard 
              title="Databases" 
              items={DATA.skills.databases} 
              icon={Database} 
            />
            <SkillCard 
              title="Languages" 
              items={DATA.skills.languages} 
              icon={Code2} 
            />
            <SkillCard 
              title="Cloud & DevOps" 
              items={DATA.skills.deployment} 
              icon={ExternalLink} 
            />
            <SkillCard 
              title="Tools" 
              items={DATA.skills.tools} 
              icon={Terminal} 
            />
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            title="Achievements" 
            subtitle="Recognition and extracurricular contributions."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {DATA.achievements.map((achievement, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass p-8 rounded-3xl flex gap-6 items-start"
              >
                <div className="p-4 rounded-2xl bg-accent/10 text-accent shrink-0">
                  <Award size={32} />
                </div>
                <div>
                  <p className="text-lg text-white/80 leading-relaxed">
                    {achievement}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] -z-10" />
        
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight">
              Let's build something <br />
              <span className="text-gradient">extraordinary</span> together.
            </h2>
            <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
              I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a 
                href={`mailto:${DATA.email}`}
                className="flex items-center gap-3 px-10 py-5 rounded-full bg-accent text-white font-bold hover:bg-accent/80 transition-all transform hover:scale-105 shadow-lg shadow-accent/20"
              >
                <Mail size={24} />
                Say Hello
              </a>
              <a 
                href={DATA.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 px-10 py-5 rounded-full glass font-bold hover:bg-white/10 transition-all transform hover:scale-105"
              >
                <Linkedin size={24} />
                LinkedIn
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xl font-display font-bold tracking-tighter">
            DB<span className="text-accent">.</span>
          </div>
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} {DATA.name}. Built with React, Tailwind & Motion.
          </p>
          <div className="flex gap-6">
            <a href={DATA.linkedin} target="_blank" rel="noreferrer" className="text-white/40 hover:text-accent transition-colors">
              <Linkedin size={20} />
            </a>
            <a href={`mailto:${DATA.email}`} className="text-white/40 hover:text-accent transition-colors">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </footer>
      <SpeedInsights />
    </div>
  );
}
