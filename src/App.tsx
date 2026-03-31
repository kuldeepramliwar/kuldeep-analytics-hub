import React, { useState, useEffect, useRef } from 'react';
import { 
  BarChart3, 
  Database, 
  FileSpreadsheet, 
  Layout, 
  ChevronDown, 
  ChevronUp, 
  Star, 
  Linkedin, 
  Github, 
  Mail, 
  FileText, 
  ExternalLink,
  CheckCircle2,
  TrendingUp,
  Users,
  ShieldCheck,
  ArrowRight,
  Code2,
  PieChart
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { cn } from './lib/utils';
import { TOOL_DATA, BANK_LOAN_DATA, type Project as ProjectType } from './constants';

// --- Constants ---
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxqHstJglKs0I9eq-meFTBUr1UugOH5KpnQaryi15F6WxF28Sxy1YS6C7WujcfAtw_Igw/exec';

const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/kuldeep-ramliwar-3632673a3/',
  github: 'https://github.com/kuldeepramliwar',
  email: 'mailto:kuldeepramliwar@gmail.com',
  resume: '/src/Kuldeep Resume.pdf'
};

// --- Components ---

const Particles = () => {
  return (
    <div className="particles-container">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-cyan-400/30 rounded-full"
          initial={{ 
            x: Math.random() * 100 + '%', 
            y: Math.random() * 100 + '%',
            opacity: Math.random()
          }}
          animate={{ 
            y: [null, '-100%'],
            opacity: [0, 1, 0]
          }}
          transition={{ 
            duration: Math.random() * 10 + 10, 
            repeat: Infinity, 
            ease: "linear" 
          }}
        />
      ))}
    </div>
  );
};

const Counter = ({ value, duration = 2, suffix = "" }: { value: number, duration?: number, suffix?: string }) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const end = value;
    const totalFrames = duration * 60;
    const increment = end / totalFrames;
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    
    return () => clearInterval(timer);
  }, [value, duration]);
  
  return <span>{count}{suffix}</span>;
};

const Teaser = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-white overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <Particles />
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 text-center"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 text-gradient">
          KULDEEP
        </h1>
        <p className="text-cyan-400/80 font-mono tracking-[0.3em] uppercase text-sm">
          Data Analyst & Strategist
        </p>
      </motion.div>
      <motion.div 
        className="absolute bottom-20 w-48 h-1 bg-white/10 rounded-full overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <motion.div 
          className="h-full bg-cyan-500"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
      </motion.div>
    </motion.div>
  );
};

const AccessModal = ({ onAccessGranted }: { onAccessGranted: () => void }) => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const params = new URLSearchParams();
    params.append('type', 'access');
    params.append('name', formData.name);
    params.append('email', formData.email);
    params.append('phone', formData.phone);
    
    try {
      await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        body: params
      });
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsSubmitting(false);
      onAccessGranted();
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="glass-dark w-full max-w-md p-8 rounded-2xl border-cyan-500/30"
      >
        <div className="text-center mb-8">
          <ShieldCheck className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Portfolio Access</h2>
          <p className="text-gray-400 text-sm">Please provide your details to view the full portfolio.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-cyan-400 mb-1">Full Name</label>
            <input 
              required
              type="text" 
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
              placeholder="John Doe"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-cyan-400 mb-1">Email Address</label>
            <input 
              required
              type="email" 
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
              placeholder="john@example.com"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-cyan-400 mb-1">Phone (Optional)</label>
            <input 
              type="tel" 
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
              placeholder="+1 234 567 890"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
            />
          </div>
          <button 
            disabled={isSubmitting}
            type="submit" 
            className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 glow-cyan"
          >
            {isSubmitting ? 'Verifying...' : 'Unlock Portfolio'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </motion.div>
    </div>
  );
};

const ToolSection = ({ tool, projects, color }: { tool: string, projects: ProjectType[], color: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={cn(
      "mb-6 rounded-xl overflow-hidden transition-all duration-500 border border-gray-100 shadow-sm",
      isOpen ? "bg-white border-l-4" : "bg-white hover:bg-gray-50 border-l-4",
      color
    )}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 flex items-center justify-between text-left"
      >
        <div className="flex items-center gap-4">
          <div className={cn("p-2 rounded-lg bg-gray-50", isOpen && "bg-cyan-50")}>
            {tool === 'Power BI' && <BarChart3 className="w-6 h-6 text-yellow-500" />}
            {tool === 'Tableau' && <PieChart className="w-6 h-6 text-blue-500" />}
            {tool === 'Excel' && <FileSpreadsheet className="w-6 h-6 text-green-500" />}
            {tool === 'SQL' && <Database className="w-6 h-6 text-purple-500" />}
          </div>
          <h3 className="text-xl font-bold text-gray-900">{tool}</h3>
        </div>
        {isOpen ? <ChevronUp className="text-gray-400" /> : <ChevronDown className="text-gray-400" />}
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <div className="px-6 pb-8 space-y-8">
              {projects.map((project, idx) => (
                <div key={idx} className="pt-6 border-t border-gray-100 first:border-t-0">
                  <h4 className="text-cyan-600 font-bold text-lg mb-4 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5" />
                    {project.title}
                  </h4>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      {project.image && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="relative group rounded-xl overflow-hidden border border-gray-200 shadow-sm bg-gray-50 aspect-video mb-4"
                        >
                          <img 
                            src={project.image} 
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-full text-xs font-bold text-gray-900 flex items-center gap-2">
                              <ExternalLink className="w-3 h-3" /> View Full Dashboard
                            </div>
                          </div>
                        </motion.div>
                      )}
                      <div>
                        <span className="text-xs font-mono text-gray-500 uppercase tracking-widest block mb-2">Problem Statement</span>
                        <p className="text-gray-800 text-sm leading-relaxed">{project.problem}</p>
                      </div>
                      <div>
                        <span className="text-xs font-mono text-gray-500 uppercase tracking-widest block mb-2">Proposed Solution</span>
                        <p className="text-gray-800 text-sm leading-relaxed">{project.solution}</p>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div>
                        <span className="text-xs font-mono text-gray-500 uppercase tracking-widest block mb-2">Analytical Approach</span>
                        <p className="text-gray-800 text-sm leading-relaxed">{project.approach}</p>
                      </div>
                      <div className="bg-cyan-50 p-6 rounded-2xl border border-cyan-100 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                          <Star className="w-12 h-12 text-cyan-600" />
                        </div>
                        <span className="text-xs font-mono text-cyan-600 uppercase tracking-widest block mb-2">Key Outcome</span>
                        <p className="text-cyan-900 text-sm font-medium leading-relaxed">{project.outcome}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const RatingSection = ({ title, type }: { title: string, type: 'portfolio' | 'design' }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleRate = async (val: number) => {
    setRating(val);
    setSubmitted(true);
    try {
      await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({ type: 'rating', ratingType: type, value: val })
      });   
    } catch (error) {
      console.error('Rating submission failed:', error);
    }
  };

  return (
    <div className="glass p-6 rounded-2xl text-center">
      <h4 className="text-gray-700 font-bold mb-4">{title}</h4>
      <div className="flex justify-center gap-2 mb-4">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            disabled={submitted}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            onClick={() => handleRate(star)}
            className="transition-transform hover:scale-125 disabled:cursor-default"
          >
            <Star 
              className={cn(
                "w-8 h-8 transition-colors",
                (hover || rating) >= star ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
              )} 
            />
          </button>
        ))}
      </div>
      {submitted && <p className="text-green-600 text-sm font-medium">Thank you for your feedback!</p>}
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [showTeaser, setShowTeaser] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, 100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  if (showTeaser) return <Teaser onComplete={() => setShowTeaser(false)} />;
  if (!hasAccess) return <AccessModal onAccessGranted={() => setHasAccess(true)} />;

  return (
    <div className="min-h-screen bg-[#f8fafc] selection:bg-cyan-500/30">
      {/* Header */}
      <header className="fixed top-0 w-full z-30 glass-dark border-b-0">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-bold text-gradient tracking-tighter">KULDEEP</div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
            <a href="#tools" className="hover:text-cyan-400 transition-colors">Tools</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </nav>
          <div className="flex items-center gap-4">
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" className="p-2 text-gray-400 hover:text-cyan-400 transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" className="p-2 text-gray-400 hover:text-cyan-400 transition-colors">
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#050505]">
        <Particles />
        <div className="absolute inset-0 grid-pattern opacity-20" />
        
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 text-center px-6"
        >
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-mono tracking-widest uppercase mb-6 border border-cyan-500/20">
              Available for Opportunities
            </span>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-6">
              Turning Data Into <br />
              <span className="text-gradient">Strategic Impact</span>
            </h1>
            <p className="max-w-3xl mx-auto text-gray-400 text-base md:text-lg mb-10 leading-relaxed">
              Final-year B.Tech Computer Science student based in Pune, specializing in transforming complex datasets 
              into clean, interactive dashboards using Power BI, Tableau, Excel, and SQL.
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-28">
              <a 
                href="#projects" 
                className="px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl transition-all transform hover:scale-105 glow-cyan flex items-center gap-2"
              >
                View Portfolio <ChevronDown className="w-4 h-4" />
              </a>
              <a 
                href={SOCIAL_LINKS.resume} 
                className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl border border-white/10 transition-all flex items-center gap-2"
              >
                Download CV <FileText className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Hero Metrics */}
        <div className="absolute bottom-12 left-0 w-full px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Projects Completed", value: 5, suffix: "+" },
              { label: "Tools Mastered", value: 8, suffix: "+" },
              { label: "Certifications", value: 3, suffix: "+" },
              { label: "Data Cleaning", value: 100, suffix: "%" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + (i * 0.1) }}
                className="text-center md:text-left"
              >
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs font-mono text-gray-500 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="relative z-10 pt-40">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* About Section */}
          <section id="about" className="mb-24">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass p-8 md:p-12 rounded-[2rem] bg-white border border-gray-100"
            >
              <div className="flex flex-col md:flex-row gap-12 items-center">
                <div className="w-full md:w-1/3">
                  <div className="aspect-square rounded-2xl overflow-hidden border-4 border-white shadow-xl bg-gray-100">
                    <img 
                      src="/src/profile.jpg" 
                      alt="Kuldeep Rao" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <div className="w-full md:w-2/3">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">Professional Bio</h2>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    Kuldeep is a results-driven Data Analyst and final-year B.Tech Computer Science student based in Pune, Maharashtra, with hands-on expertise in Excel, Power BI, Tableau, and SQL. 
                  </p>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    With a unique background combining Graphic Design, and Data Analytics, he brings both technical precision and visual storytelling to complex business problems. Kuldeep specializes in transforming raw, messy datasets into clean, interactive dashboards that help organizations make faster, smarter, data-driven decisions.
                  </p>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Project Showcase: Bank Loan Analysis */}
          <section id="projects" className="mb-24">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass p-8 md:p-12 rounded-[2rem] shadow-2xl bg-white"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                <div>
                  <h2 className="text-4xl font-bold text-gray-900 tracking-tight mb-2">Bank Loan Analysis</h2>
                  <p className="text-gray-500 max-w-xl">Comprehensive study of 12-month lending trends, identifying patterns in approval rates and risk factors.</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm font-bold">
                    <TrendingUp className="w-4 h-4" /> High Accuracy
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-bold">
                    <Users className="w-4 h-4" /> 10k+ Records
                  </div>
                </div>
              </div>

              {/* Chart */}
              <div className="h-[400px] w-full mb-12">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={BANK_LOAN_DATA}>
                    <defs>
                      <linearGradient id="colorApproved" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorRejected" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                    />
                    <Area type="monotone" dataKey="approved" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#colorApproved)" />
                    <Area type="monotone" dataKey="rejected" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorRejected)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Methodology */}
              <div className="grid md:grid-cols-3 gap-8">
                <div className="p-6 bg-gray-50 rounded-2xl">
                  <div className="w-10 h-10 bg-cyan-100 text-cyan-600 rounded-lg flex items-center justify-center mb-4">
                    <Database className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Data Collection</h4>
                  <p className="text-sm text-gray-600">Aggregated data from multiple banking legacy systems, ensuring data integrity through rigorous cleaning pipelines.</p>
                </div>
                <div className="p-6 bg-gray-50 rounded-2xl">
                  <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mb-4">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Processing</h4>
                  <p className="text-sm text-gray-600">Applied advanced SQL transformations and Python scripts to normalize disparate loan categories and applicant profiles.</p>
                </div>
                <div className="p-6 bg-gray-50 rounded-2xl">
                  <div className="w-10 h-10 bg-yellow-100 text-yellow-600 rounded-lg flex items-center justify-center mb-4">
                    <Layout className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Visualization</h4>
                  <p className="text-sm text-gray-600">Crafted intuitive Power BI dashboards for executive review, highlighting key risk metrics and growth opportunities.</p>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Tool Showcase Section */}
          <section id="tools" className="mb-24">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Analytical Toolkit</h2>
              <p className="text-gray-500">Deep dive into specific projects categorized by the tools utilized.</p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <ToolSection tool="Power BI" projects={TOOL_DATA[0].projects} color="border-yellow-400" />
              <ToolSection tool="Tableau" projects={TOOL_DATA[1].projects} color="border-blue-400" />
              <ToolSection tool="Excel" projects={TOOL_DATA[2].projects} color="border-green-400" />
              <ToolSection tool="SQL" projects={TOOL_DATA[3].projects} color="border-purple-400" />
            </div>
          </section>

          {/* Feedback Section */}
          <section className="mb-24">
            <div className="grid md:grid-cols-2 gap-8">
              <RatingSection title="Portfolio Quality" type="portfolio" />
              <RatingSection title="Website Design" type="design" />
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-[#050505] text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Let's build something <br /><span className="text-gradient">exceptional</span> together.</h2>
              <p className="text-gray-400 mb-8 max-w-md">Currently open to full-time roles and strategic consulting projects in data analytics and business intelligence.</p>
              <div className="flex gap-4">
                <a href={SOCIAL_LINKS.email} className="p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
                  <Mail className="w-6 h-6 text-cyan-400" />
                </a>
                <a href={SOCIAL_LINKS.linkedin} className="p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
                  <Linkedin className="w-6 h-6 text-cyan-400" />
                </a>
                <a href={SOCIAL_LINKS.github} className="p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
                  <Github className="w-6 h-6 text-cyan-400" />
                </a>
              </div>
            </div>
            <div className="glass-dark p-8 rounded-2xl border-white/5">
              <h3 className="text-xl font-bold mb-4">Quick Contact</h3>
              <p className="text-gray-400 text-sm mb-6">Drop me a line or connect on LinkedIn for a faster response.</p>
              <a 
                href={SOCIAL_LINKS.email}
                className="inline-flex items-center gap-2 text-cyan-400 font-bold hover:underline"
              >
                kuldeepramliwar@gmail.com <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
          <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>© 2026 Kuldeep. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
