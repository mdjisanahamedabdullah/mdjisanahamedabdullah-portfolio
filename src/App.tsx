import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Canvas, useFrame, useThree, extend } from '@react-three/fiber';
import { Html, OrbitControls, Stars, Text, Center } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster, toast } from 'react-hot-toast';
import { 
  Code, Briefcase, GraduationCap, Award, Mail, Phone, MapPin, 
  Menu, X, ChevronRight, Download, ArrowUpRight,
  Server, BookOpen, Users, Cpu, Star, Send, Sparkles, Globe,
  Sun, Moon, Eye, EyeOff, Maximize, Minimize, Check, AlertCircle,
  Loader2, Copy, ExternalLink, Database
} from 'lucide-react';
import * as THREE from 'three';
import { PDFDownloadLink } from '@react-pdf/renderer';

// ============================
// Custom SVG Icons
// ============================

const LinkedinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const GithubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const TwitterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
  </svg>
);

const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const ThreadsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm-1-13h2v8h-2zm0 10h2v2h-2z"></path>
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>
);

// ============================
// Three.js Extended Components
// ============================

extend({ Text, Center });

// Hero 3D Scene (Optimized)
function HeroScene() {
  const sphereRef = useRef<THREE.Mesh>(null);
  
  useFrame((state, delta) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * 0.15;
      sphereRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.8) * 0.08;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 10, 7]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-5, 5, -5]} intensity={2} color="#6366f1" />
      
      <mesh ref={sphereRef} position={[0, 0, 0]} scale={1.4}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshStandardMaterial
          color="#1e1b4b"
          metalness={0.3}
          roughness={0.2}
          transparent
          opacity={0.4}
          wireframe={true}
        />
      </mesh>
    </group>
  );
}

// Skills Orbit Visualization (Clean)
function SkillsOrbit({ skills, isDark }) {
  const containerSize = 288;
  const center = containerSize / 2; // 144
  const orbitRadius = 108;
  
  return (
    <div className="relative" style={{ width: containerSize, height: containerSize, margin: '0 auto' }}>      
      {/* Center glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full blur-xl opacity-40"
        style={{ background: isDark ? '#6366f1' : '#4f46e5' }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
      
      {/* Outer ring */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full border border-dashed opacity-20"
        style={{ borderColor: isDark ? '#6366f1' : '#4f46e5' }}
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      />
      
      {/* Skill spheres */}
      {skills.map((skill, i) => {
        const angle = (i / skills.length) * Math.PI * 2;
        const x = Math.cos(angle) * orbitRadius;
        const y = Math.sin(angle) * orbitRadius * 0.3 + (i % 2 === 0 ? 24 : -24);
        
        // Convert to percentage for left/top positioning
        const leftPct = 50 + (x / center) * 50;
        const topPct = 50 + (y / center) * 50;
        
        return (
          <motion.div
            key={skill.name}
            className="absolute w-16 h-16 rounded-full flex items-center justify-center cursor-pointer"
            style={{ 
              left: `${leftPct}%`,
              top: `${topPct}%`,
              transform: 'translate(-50%, -50%)',
              background: `linear-gradient(135deg, ${isDark ? '#6366f1' : '#4f46e5'}, ${isDark ? '#a855f7' : '#ec4899'})`,
              boxShadow: isDark 
                ? '0 0 30px rgba(99, 102, 241, 0.5), inset 0 2px 4px rgba(255,255,255,0.1)'
                : '0 0 30px rgba(79, 70, 229, 0.5), inset 0 2px 4px rgba(255,255,255,0.1)'
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: i * 0.1, type: 'spring', stiffness: 100 }}
            whileHover={{ scale: 1.15, y: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => toast.success(`${skill.name}: ${skill.level}`, { icon: '✨' })}
          >
            <span className="text-xs font-bold text-white text-center px-2 leading-tight" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}>
              {skill.name}
            </span>
            <motion.div
              className="absolute inset-0 rounded-full opacity-30"
              style={{ background: `linear-gradient(135deg, ${isDark ? '#6366f1' : '#4f46e5'}, ${isDark ? '#a855f7' : '#ec4899'})` }}
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
            />
          </motion.div>
        );
      })}
      
      {/* Connecting lines - SVG */}
      <svg className="absolute inset-0" viewBox={`0 0 ${containerSize} ${containerSize}`} preserveAspectRatio="none" style={{ pointerEvents: 'none' }}>
        {skills.map((_, i) => {
          const angle = (i / skills.length) * Math.PI * 2;
          const x = center + Math.cos(angle) * orbitRadius;
          const y = center + Math.sin(angle) * orbitRadius * 0.3 + (i % 2 === 0 ? 24 : -24);
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={x}
              y2={y}
              stroke={isDark ? '#6366f1' : '#4f46e5'}
              strokeWidth={1}
              strokeDasharray="4,4"
              opacity={0.2}
            />
          );
        })}
      </svg>
    </div>
  );
}

// Three.js Canvas Wrappers
function BackgroundCanvas({ mousePosition, isDark }) {
  return (
    <Canvas 
      camera={{ position: [0, 0, 20], fov: 50 }}
      style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false }}
    >
      <color attach="background" args={[isDark ? "#020617" : "#f8fafc"]} />
      <Stars radius={100} depth={50} count={1500} factor={4} saturation={0} opacity={0.4} color={isDark ? "#64748b" : "#94a3b8"} />
    </Canvas>
  );
}

function HeroCanvas({ mousePosition }) {
  return (
    <Canvas 
      camera={{ position: [0, 0, 5], fov: 45 }}
      style={{ width: '100%', height: '100%', minHeight: '400px' }}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={["transparent"]} />
      <HeroScene mousePosition={mousePosition} />
    </Canvas>
  );
}

function SkillsCanvas({ skills, isDark }) {
  return (
    <div className="w-full h-full min-h-[400px] flex items-center justify-center">
      <SkillsOrbit skills={skills} isDark={isDark} />
    </div>
  );
}

// ============================
// UI Components
// ============================

function GlassCard({ children, className = "", hover = true, ...props }) {
  return (
    <motion.div
      className={`
        glass-panel rounded-2xl p-6 sm:p-8 transition-all duration-300
        ${hover ? 'hover:border-indigo-500/30 hover:shadow-[0_0_40px_rgba(99,102,241,0.1)] hover:-translate-y-1' : ''}
        ${className}
      `}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

function SectionTitle({ title, subtitle }) {
  return (
    <motion.div className="text-center space-y-2 mb-16" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-indigo-400 text-sm font-medium border border-indigo-500/20">
        <Sparkles size={14} /> {title}
      </span>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white dark:text-white">
        {subtitle}
      </h2>
    </motion.div>
  );
}

function NavLink({ href, children, active, className = "" }) {
  return (
    <a
      href={href}
      className={`
        text-sm font-medium transition-colors relative
        ${active 
          ? 'text-indigo-400' 
          : 'text-slate-300 dark:text-slate-300 hover:text-indigo-400'
        }
        ${className}
      `}
    >
      {children}
      {active && (
        <span className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-indigo-400" />
      )}
    </a>
  );
}

function SocialLink({ href, icon: Icon, label, color, isDark }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`group p-3 rounded-xl glass-panel transition-all hover:scale-110 ${isDark ? '' : 'dark:bg-slate-800/50'}`}
      aria-label={label}
    >
      <Icon size={20} className={`transition-colors ${color}`} />
    </a>
  );
}

function Tag({ children, color = "indigo" }) {
  const colors = {
    indigo: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
    purple: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    pink: "bg-pink-500/20 text-pink-300 border-pink-500/30",
    amber: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  };
  return (
    <span className={`px-3 py-1 rounded-xl text-xs font-medium border ${colors[color]}`}>
      {children}
    </span>
  );
}

function SkillCard({ icon: Icon, title, skills, color, index }) {
  return (
    <motion.div
      custom={index}
      className="glass-card p-6 rounded-3xl space-y-4 text-center group"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className={`w-12 h-12 mx-auto rounded-2xl ${color}20 flex items-center justify-center font-bold mb-4 group-hover:scale-110 transition-transform`}>
        <Icon size={24} className={color.replace('20', '400')} />
      </div>
      <h3 className="text-lg font-bold text-white">{title}</h3>
      <div className="flex flex-wrap justify-center gap-2 pt-2">
        {skills.map((skill, i) => (
          <Tag key={i} color={color.replace('20', '')}>{skill}</Tag>
        ))}
      </div>
    </motion.div>
  );
}

function ProjectCard({ title, description, tags, status, year, gradient, index, onClick }) {
  return (
    <motion.div
      custom={index}
      className="relative overflow-hidden group flex flex-col h-full cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={onClick}
    >
      <GlassCard className="flex flex-col h-full relative z-10" hover={false}>
        <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity ${gradient}`} />
        <div className="flex items-center justify-between mb-4 relative z-10">
          <Tag color={status === 'in-progress' ? 'purple' : 'indigo'}>
            {status === 'in-progress' ? 'In Progress' : 'Completed'}
          </Tag>
          <span className="text-xs text-slate-500 dark:text-slate-400">{year}</span>
        </div>
        <h3 className="text-xl font-bold text-white mb-3 relative z-10">{title}</h3>
        <p className="text-slate-300 dark:text-slate-300 text-sm leading-relaxed mb-4 relative z-10 flex-1">
          {description}
        </p>
        <div className="flex flex-wrap gap-2 relative z-10">
          {tags.map((tag, i) => (
            <Tag key={i} color="indigo">{tag}</Tag>
          ))}
        </div>
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="px-3 py-1.5 rounded-lg glass-panel text-xs font-medium text-indigo-400 flex items-center gap-1">
            <Maximize size={12} /> View Details
          </span>
        </div>
      </GlassCard>
    </motion.div>
  );
}

// Project Modal
function ProjectModal({ project, onClose, isDark }) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className={`glass-panel rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-8 ${isDark ? 'dark:border-indigo-500/20' : ''}`}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Tag color={project.status === 'in-progress' ? 'purple' : 'indigo'}>
                  {project.status === 'in-progress' ? 'In Progress' : 'Completed'}
                </Tag>
                <span className="text-xs text-slate-500 dark:text-slate-400">{project.year}</span>
              </div>
              <h2 className="text-2xl font-bold text-white">{project.title}</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl glass-panel hover:bg-slate-800/50 transition-colors"
              aria-label="Close modal"
            >
              <X size={20} className="text-slate-400" />
            </button>
          </div>
          
          <p className="text-slate-300 dark:text-slate-300 leading-relaxed mb-6">{project.fullDescription}</p>
          
          <div className="mb-6">
            <h3 className="font-semibold text-white mb-3">Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, i) => (
                <Tag key={i} color="indigo">{tag}</Tag>
              ))}
            </div>
          </div>
          
          {project.screenshots && project.screenshots.length > 0 && (
            <div className="mb-6">
              <h3 className="font-semibold text-white mb-3">Screenshots</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.screenshots.map((shot, i) => (
                  <div key={i} className="rounded-xl overflow-hidden bg-slate-900/50 border border-slate-800">
                    <img 
                      src={shot} 
                      alt={`${project.title} screenshot ${i + 1}`}
                      className="w-full h-auto"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-800">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium flex items-center gap-2 hover:shadow-lg hover:shadow-indigo-500/25 transition-all"
              >
                <ExternalLink size={16} /> Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl glass-panel border border-indigo-500/30 text-indigo-300 font-medium flex items-center gap-2 hover:bg-indigo-500/10 transition-all"
              >
                <GithubIcon /> Source Code
              </a>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// Contact Form with Validation
function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    else if (formData.message.trim().length < 10) newErrors.message = 'Message must be at least 10 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API call
    
    toast.success('Message sent successfully!', { icon: '✨' });
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <form onSubmit={handleSubmit} className="glass-panel p-8 rounded-3xl space-y-6">
      <h3 className="text-2xl font-bold text-white">Send Me a Message</h3>
      
      {submitted && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-sm flex items-center gap-2"
        >
          <Check size={16} /> Thank you! Your message has been sent successfully.
        </motion.div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Your Name</label>
          <input 
            type="text" 
            required
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            onBlur={validate}
            placeholder="John Doe" 
            className={`w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors ${errors.name ? 'border-red-500 focus:border-red-500' : ''}`}
            aria-invalid={errors.name ? 'true' : 'false'}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && <p id="name-error" className="text-red-400 text-xs mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Your Email</label>
          <input 
            type="email" 
            required
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            onBlur={validate}
            placeholder="john@example.com" 
            className={`w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors ${errors.email ? 'border-red-500 focus:border-red-500' : ''}`}
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && <p id="email-error" className="text-red-400 text-xs mt-1">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Message</label>
        <textarea 
          rows={5}
          required
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
          onBlur={validate}
          placeholder="Hello Jisan, I would like to discuss an opportunity..." 
          className={`w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors resize-none ${errors.message ? 'border-red-500 focus:border-red-500' : ''}`}
          aria-invalid={errors.message ? 'true' : 'false'}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && <p id="message-error" className="text-red-400 text-xs mt-1">{errors.message}</p>}
      </div>

      <button 
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-semibold shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={18} className="animate-spin" /> Sending...
          </>
        ) : (
          <>
            Send Message <Send size={18} />
          </>
        )}
      </button>
    </form>
  );
}

// Custom Cursor
function CustomCursor({ isDark }) {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cursorVisible, setCursorVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      setCursorVisible(true);
    };
    const handleMouseLeave = () => setCursorVisible(false);
    const handleMouseEnter = () => setCursorVisible(true);
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseenter', handleMouseEnter);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, []);

  if (!cursorVisible) return null;

  return (
    <motion.div
      className={`fixed pointer-events-none z-[9999] w-8 h-8 rounded-full border-2 transition-all duration-150 ${isDark ? 'border-indigo-400/50' : 'border-indigo-600/50'}`}
      style={{
        left: cursorPos.x - 8,
        top: cursorPos.y - 8,
      }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
    >
      <div className={`w-full h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 opacity-20`} />
    </motion.div>
  );
}

// Theme Toggle
function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="p-3 rounded-xl glass-panel transition-all hover:scale-110 relative overflow-hidden"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <motion.div
        initial={false}
        animate={{ rotate: isDark ? 180 : 0, scale: [1, 0.8, 1] }}
        transition={{ duration: 0.3 }}
        className="relative z-10"
      >
        {isDark ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-indigo-400" />}
      </motion.div>
    </button>
  );
}

// Resume Viewer Component
function ResumeViewer() {
  const [isOpen, setIsOpen] = useState(false);
  const [downloadUrl] = useState('/resume.pdf');

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-5 py-2.5 rounded-xl glass-panel text-slate-200 font-medium hover:border-indigo-500/50 hover:text-white transition-all flex items-center gap-2"
      >
        <Download size={16} /> Resume
      </button>
      
      <button
        onClick={() => window.open(downloadUrl, '_blank')}
        className="px-5 py-2.5 rounded-xl glass-panel border border-indigo-500/30 text-indigo-300 font-medium hover:bg-indigo-500/10 transition-all flex items-center gap-2"
      >
        <Eye size={16} /> View PDF
      </button>

      {isOpen && (
        <AnimatePresence>
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              className="glass-panel rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden p-0"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b border-slate-800">
                <h3 className="text-xl font-bold text-white">Resume Preview</h3>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => window.open(downloadUrl, '_blank')}
                    className="px-3 py-1.5 rounded-lg glass-panel text-slate-300 hover:text-white transition-colors flex items-center gap-1 text-sm"
                  >
                    <ExternalLink size={14} /> Open in New Tab
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-xl glass-panel hover:bg-slate-800/50 transition-colors"
                    aria-label="Close modal"
                  >
                    <X size={20} className="text-slate-400" />
                  </button>
                </div>
              </div>
              <div className="h-[calc(90vh-80px)]">
                <iframe
                  src={`${downloadUrl}#toolbar=0&navpanes=0&scrollbar=1`}
                  className="w-full h-full border-0"
                  title="Resume PDF"
                />
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      )}
    </>
  );
}

// ============================
// Main App Component
// ============================

// Skills data for orbit
const skillsData = [
  { name: 'C', level: 'Proficient' },
  { name: 'C++', level: 'Proficient' },
  { name: 'Java', level: 'Advanced' },
  { name: 'MySQL', level: 'Advanced' },
  { name: 'HTML', level: 'Intermediate' },
  { name: 'Database Design', level: 'Advanced' },
  { name: 'Software Installation', level: 'Expert' },
  { name: 'Client Support', level: 'Expert' },
];

// Project data with extended details
const projectsData = [
  {
    id: 1,
    title: "Smart Prepaid Electricity Meter Information System (SPEMIS)",
    description: "Developed a complete management system featuring database architecture, user login authentication, bill calculation, recharge modules, and a responsive GUI interface. Built as a course project in a team of 2.",
    fullDescription: "The Smart Prepaid Electricity Meter Information System (SPEMIS) is a comprehensive desktop application built with Java Swing and MySQL. It addresses the need for automated electricity meter management, allowing utility companies to handle customer accounts, meter readings, billing, and recharge operations efficiently. The system features role-based access control (admin/customer), real-time meter reading synchronization, automated bill generation based on consumption slabs, secure recharge voucher system, and a user-friendly dashboard with consumption analytics. This project strengthened my skills in database normalization, JDBC connection pooling, Swing UI design patterns, and multi-threaded application architecture.",
    tags: ["Java", "MySQL", "Swing", "JDBC", "Database Design", "MVC Pattern"],
    status: "completed",
    year: "2020 – 2021",
    gradient: "bg-gradient-to-bl from-indigo-500 to-purple-500",
    githubUrl: "https://github.com/mdjisanahamedabdullah/spemis",
    liveUrl: null,
    screenshots: []
  },
  {
    id: 2,
    title: "Blood Donation Management System",
    description: "Built a comprehensive system featuring database schema design, secure login, donor list management with blood group filtering and search functionality, and an interactive user interface. Built as a course project in a team of 2.",
    fullDescription: "The Blood Donation Management System is a completed desktop application aimed at streamlining the blood donation process for hospitals and blood banks. The system features a robust MySQL database schema with normalized tables for donors, blood inventory, requests, and donation history. Key functionalities include donor registration with eligibility tracking, blood group-based search and filtering, automated compatibility matching, appointment scheduling, inventory management with expiry tracking, and emergency request broadcasting. The frontend is built with Java Swing, incorporating modern UI patterns and real-time data updates. This project demonstrates my ability to design scalable database systems and build user-centric applications for healthcare.",
    tags: ["Java", "MySQL", "Swing", "System Design", "Search Algorithms", "Healthcare IT"],
    status: "completed",
    year: "Fall 2026",
    gradient: "bg-gradient-to-bl from-purple-500 to-pink-500",
    githubUrl: "https://github.com/mdjisanahamedabdullah/bdms",
    liveUrl: null,
    screenshots: []
  },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);

  // Theme effect
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  // Initialize theme from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved) setIsDark(saved === 'dark');
    else setIsDark(window.matchMedia('(prefers-color-scheme: dark)').matches);
  }, []);

  // Scroll spy
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ['hero', 'about', 'experience', 'projects', 'skills', 'education', 'contact'];
      const scrollPosition = window.scrollY + 200;
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleProjectClick = (project) => setSelectedProject(project);
  const closeProjectModal = () => setSelectedProject(null);

  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Md_Jisan_Ahamed_Resume.pdf';
    link.click();
    toast.success('Resume download started!', { icon: '📄' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans relative overflow-x-hidden dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
      {/* Three.js Background */}
      <BackgroundCanvas isDark={isDark} />


      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-panel py-4 shadow-xl' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center font-bold text-lg shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              JA
            </div>
            <span className="font-extrabold text-xl tracking-tight text-white">Md. Jisan Ahamed</span>
          </a>

          <div className="hidden md:flex items-center gap-10 text-sm font-medium">
            {['About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact'].map((item) => (
              <NavLink 
                key={item} 
                href={`#${item.toLowerCase()}`}
                active={activeSection === item.toLowerCase()}
              >
                {item}
              </NavLink>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />
            <ResumeViewer />
            <a 
              href="#contact"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:scale-105 transition-all"
            >
              Let's Connect
            </a>
          </div>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl glass-panel text-slate-300 hover:text-white"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 glass-panel border-b border-slate-800 p-6 flex flex-col gap-4 shadow-2xl animate-fadeIn">
            <ThemeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />
            {['About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-300 hover:text-indigo-400 font-medium py-2 transition-colors"
              >
                {item}
              </a>
            ))}
            <div className="flex flex-col gap-2 pt-2">
              <button onClick={downloadResume} className="w-full px-5 py-3 rounded-xl glass-panel text-slate-200 font-medium hover:border-indigo-500/50 hover:text-white transition-all flex items-center justify-center gap-2">
                <Download size={16} /> Download Resume
              </button>
              <button onClick={() => window.open('/resume.pdf', '_blank')} className="w-full px-5 py-3 rounded-xl glass-panel border border-indigo-500/30 text-indigo-300 font-medium hover:bg-indigo-500/10 transition-all flex items-center justify-center gap-2">
                <Eye size={16} /> View PDF
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center pt-24 pb-16 px-6 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          <div className="lg:col-span-7 space-y-8 relative z-10">
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-indigo-400 text-sm font-medium border border-indigo-500/20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Sparkles size={16} /> CSE Undergraduate & Software/IT Professional
            </motion.div>
            
            <motion.h1 
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Hi, I'm <span className="text-indigo-400 font-bold">Md. Jisan Ahamed</span>
            </motion.h1>
            
            <motion.p 
              className="text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Computer Science & Engineering undergraduate at North Western University. 
              Passionate about building robust software systems, database management, and IT solutions 
              with practical industry experience.
            </motion.p>

            <motion.div 
              className="flex flex-wrap items-center gap-4 pt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <a 
                href="#projects"
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-semibold shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-105 transition-all flex items-center gap-2 group"
              >
                Explore My Work <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#contact"
                className="px-8 py-4 rounded-xl glass-panel text-slate-200 font-semibold hover:border-indigo-500/50 hover:text-white transition-all flex items-center gap-2"
              >
                Get In Touch
              </a>
              <button 
                onClick={downloadResume}
                className="px-8 py-4 rounded-xl glass-panel border border-indigo-500/30 text-indigo-300 font-semibold hover:bg-indigo-500/10 transition-all flex items-center gap-2"
              >
                <Download size={18} /> Resume
              </button>
            </motion.div>

            <motion.div 
              className="flex items-center gap-3 pt-4 flex-wrap text-slate-400"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <SocialLink href="https://github.com/mdjisanahamedabdullah" icon={GithubIcon} label="GitHub" color="text-slate-400 hover:text-indigo-400" isDark={isDark} />
              <SocialLink href="https://linkedin.com/in/md-jisan-ahamed-abdullah7b2501379" icon={LinkedinIcon} label="LinkedIn" color="text-slate-400 hover:text-indigo-400" isDark={isDark} />
              <SocialLink href="https://x.com/mdjisanahamed01" icon={TwitterIcon} label="Twitter/X" color="text-slate-400 hover:text-indigo-400" isDark={isDark} />
              <SocialLink href="https://www.facebook.com/mdjisanahamed.abdullah" icon={FacebookIcon} label="Facebook" color="text-slate-400 hover:text-indigo-400" isDark={isDark} />
              <SocialLink href="https://www.instagram.com/mdjisanahamed.abdullah/" icon={InstagramIcon} label="Instagram" color="text-slate-400 hover:text-indigo-400" isDark={isDark} />
              <SocialLink href="https://www.threads.com/@mdjisanahamed.abdullah" icon={ThreadsIcon} label="Threads" color="text-slate-400 hover:text-indigo-400" isDark={isDark} />
              <SocialLink href="https://wa.me/mdjisanahamed.abdullah" icon={WhatsAppIcon} label="WhatsApp" color="text-slate-400 hover:text-indigo-400" isDark={isDark} />
              <SocialLink href="mailto:mdjisanahamedabdullah@gmail.com" icon={Mail} label="Email" color="text-slate-400 hover:text-indigo-400" isDark={isDark} />
              <SocialLink href="tel:+8801742043500" icon={Phone} label="Phone" color="text-slate-400 hover:text-indigo-400" isDark={isDark} />
            </motion.div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto w-80 h-80 sm:w-96 sm:h-96 rounded-3xl glass-panel p-4 flex items-center justify-center shadow-2xl border border-indigo-500/30 group">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl blur-xl group-hover:blur-2xl transition-all pointer-events-none" />
              
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <motion.img 
                  src="/headshot.jpg" 
                  alt="Md. Jisan Ahamed"
                  className="w-56 h-56 sm:w-64 sm:h-64 rounded-2xl object-cover border-4 border-slate-700/50 shadow-2xl"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                />
              </div>
            </div>
            
            <motion.div 
              className="mt-8 grid grid-cols-3 gap-4 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              {[
                { value: '2+', label: 'Projects Built' },
                { value: '2+', label: 'Years Experience' },
                { value: '5+', label: 'Technologies' },
              ].map((stat, i) => (
                <motion.div 
                  key={i}
                  className="glass-card p-4 rounded-xl"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-2xl sm:text-3xl font-extrabold text-white">{stat.value}</div>
                  <div className="text-xs text-slate-400 mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto space-y-16">
          <SectionTitle title="ABOUT ME" subtitle="Get to know my background, aspirations, and what drives me in tech." />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <motion.div className="space-y-4" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
                <h3 className="text-2xl font-bold text-white">Bridging Code & Community</h3>
                <p className="text-slate-300 dark:text-slate-300 leading-relaxed">
                  I'm a Computer Science and Engineering undergraduate at North Western University, 
                  driven by a passion for solving real-world problems through software. My journey combines 
                  academic rigor with hands-on industry experience — from building database-driven applications 
                  in Java and MySQL to leading technical events and providing IT support at BIBDE.
                </p>
                <p className="text-slate-300 dark:text-slate-300 leading-relaxed">
                  Beyond code, I've served as an Executive Member of the Comptron Computer Club, 
                  coordinating CSE Fest 2025 for 80+ participants and earning a special award for 
                  social media marketing. As a Class Representative, I've advocated for 30+ students, 
                  and as a private tutor, I've helped 5 students achieve GPA 5.00 in their exams.
                </p>
              </motion.div>
              
              <motion.div 
                className="grid grid-cols-2 gap-4 pt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {[
                  { icon: Code, label: 'Programming', value: 'C, C++, Java' },
                  { icon: Server, label: 'Database', value: 'MySQL' },
                  { icon: Cpu, label: 'IT Support', value: 'Software Install & Troubleshoot' },
                  { icon: Users, label: 'Leadership', value: 'Club Exec & Class Rep' },
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    className="glass-card p-4 rounded-xl text-center"
                    whileHover={{ scale: 1.05, y: -4 }}
                  >
                    <div className="w-10 h-10 mx-auto rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center mb-3">
                      <item.icon size={20} />
                    </div>
                    <div className="font-medium text-white text-sm">{item.label}</div>
                    <div className="text-xs text-slate-400">{item.value}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="aspect-square max-w-md mx-auto rounded-3xl glass-panel p-1">
                <div className="w-full h-full rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-900/30 to-slate-900 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] from-indigo-500/10 to-transparent" />
                  <div className="relative flex flex-col items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                      <Code size={28} className="text-white" />
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-extrabold text-white">Code</div>
                      <div className="text-sm text-slate-400">with Purpose</div>
                    </div>
                    <div className="flex items-center gap-6 text-xs text-slate-500">
                      <span className="flex items-center gap-1"><Cpu size={12} /> C/C++</span>
                      <span className="flex items-center gap-1"><Database size={12} /> MySQL</span>
                      <span className="flex items-center gap-1"><Server size={12} /> Java</span>
                    </div>
                  </div>
                </div>
              </div>
              <motion.div 
                className="absolute -bottom-6 -right-6 w-24 h-24 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-2xl font-bold text-white shadow-xl"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                JA
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto space-y-16">
          <SectionTitle title="EXPERIENCE & ACTIVITIES" subtitle="Professional roles, leadership positions, and community engagement." />
          
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {[
              {
                icon: Briefcase,
                color: "indigo",
                title: "IT Support (Part-time)",
                org: "Bangladesh Institute of Building Design & Engineering (BIBDE)",
                period: "Jul 2026 – Present",
                items: [
                  "Installed required software on client computers and guided clients by phone and online",
                  "Fixed software installation problems whenever clients needed help",
                  "Prepared software installation guides for course students"
                ]
              },
              {
                icon: Award,
                color: "purple",
                title: "Executive Member",
                org: "Comptron Computer Club, North Western University",
                period: "2025 – Mid 2026",
                items: [
                  "Promoted CSE Fest 2025 across social media groups and direct sharing",
                  "Decorated stage and coordinated volunteers for 80+ participants",
                  "Received special award for top contribution to social media marketing"
                ]
              },
              {
                icon: Users,
                color: "pink",
                title: "Class Representative",
                org: "Spring 2025 Batch, Section A, NWU",
                period: "Spring 2026 – Present",
                items: [
                  "Represented about 30 students in discussions with faculty",
                  "Managed class notices, routines, and resolved exam date clashes"
                ]
              },
              {
                icon: BookOpen,
                color: "amber",
                title: "Private Tutor & Invigilator",
                org: "Self-employed & Math Olympiad",
                period: "Spring 2025 – Present",
                items: [
                  "Taught Science, English, Biology, and ICT with 100% GPA 5.00 student results",
                  "Served as invigilator for Math Olympiad exams in 2025"
                ]
              },
            ].map((exp, i) => (
              <motion.div 
                key={i}
                className="glass-card p-6 rounded-3xl group relative overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-current to-transparent opacity-0 group-hover:opacity-100 transition-opacity" style={{ backgroundColor: exp.color === 'indigo' ? '#6366f1' : exp.color === 'purple' ? '#a855f7' : exp.color === 'pink' ? '#ec4899' : '#f59e0b' }} />
                <div className="flex items-start gap-5">
                  <motion.div 
                    className={`w-14 h-14 rounded-2xl ${exp.color}600/20 flex items-center justify-center shrink-0`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <exp.icon size={26} className={`${exp.color}400`} />
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-baseline gap-4 mb-3">
                      <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                      <span className="text-xs px-3 py-1 rounded-full bg-slate-800 text-slate-400">{exp.period}</span>
                    </div>
                    <p className={`text-${exp.color}400 font-medium text-sm mb-3`}>{exp.org}</p>
                    <ul className="space-y-2 text-slate-300 dark:text-slate-300 text-sm">
                      {exp.items.map((item, j) => (
                        <motion.li 
                          key={j} 
                          className="flex items-start gap-3"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: j * 0.05 }}
                        >
                          <span className={`text-${exp.color}400 mt-1 shrink-0`}>▸</span>
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto space-y-16">
          <SectionTitle title="FEATURED PROJECTS" subtitle="Software engineering course projects built with Java, MySQL, and database systems. Click any card for details." />
          
          <motion.div 
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {projectsData.map((project, i) => (
              <ProjectCard
                key={project.id}
                {...project}
                index={i}
                onClick={() => handleProjectClick(project)}
              />
            ))}
          </motion.div>

          <motion.div 
            className="text-center pt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <a 
              href="https://github.com/mdjisanahamedabdullah" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-panel border border-indigo-500/30 text-indigo-300 font-medium hover:bg-indigo-500/10 transition-all"
            >
              <Code size={18} /> View More on GitHub <ArrowUpRight size={16} />
            </a>
          </motion.div>

          {/* Project Modal */}
          {selectedProject && (
            <ProjectModal 
              project={selectedProject} 
              onClose={closeProjectModal}
              isDark={isDark}
            />
          )}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto space-y-16">
          <SectionTitle title="TECHNICAL SKILLS" subtitle="Languages, tools, and domain expertise — hover or click the 3D spheres to explore." />
          
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* 3D Skills Orbit */}
            <motion.div 
              className="lg:col-span-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="aspect-square max-w-md mx-auto">
                <SkillsCanvas skills={skillsData} isDark={isDark} />
              </div>
              <p className="text-center text-slate-500 text-sm mt-4">Interactive 3D orbit — click spheres for details</p>
            </motion.div>

            {/* Skill Cards */}
            <motion.div 
              className="lg:col-span-3 space-y-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {[
                { icon: Code, title: "Programming", skills: ["C", "C++", "Java"], color: "indigo" },
                { icon: Server, title: "Database & Web", skills: ["MySQL", "HTML", "Database Design"], color: "purple" },
                { icon: Cpu, title: "IT & Support", skills: ["Software Installation", "Client Support", "Technical Documentation"], color: "pink" },
                { icon: Star, title: "Languages", skills: ["Bangla (Native)", "English (Professional)"], color: "amber" },
              ].map((skill, i) => (
                <SkillCard key={i} index={i} {...skill} />
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto space-y-16">
          <SectionTitle title="EDUCATION & ACHIEVEMENTS" subtitle="Academic milestones and honors." />
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {[
              {
                icon: GraduationCap,
                color: "indigo",
                period: "Spring 2025 – 2029 (Expected)",
                title: "BSc in Computer Science and Engineering",
                org: "North Western University, Khulna",
                detail: ""
              },
              {
                icon: GraduationCap,
                color: "purple",
                period: "2022",
                title: "Higher Secondary Certificate (HSC)",
                org: "Science Group",
                detail: "GPA: 4.54 / 5.00"
              },
              {
                icon: GraduationCap,
                color: "pink",
                period: "2020",
                title: "Secondary School Certificate (SSC)",
                org: "Science Group",
                detail: "GPA: 5.00 / 5.00"
              },
            ].map((edu, i) => (
              <motion.div 
                key={i}
                className="glass-card p-8 rounded-3xl text-center group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ scale: 1.02, y: -4 }}
              >
                <div className={`w-14 h-14 mx-auto rounded-2xl ${edu.color}600/20 flex items-center justify-center font-bold mb-4 group-hover:scale-110 transition-transform`}>
                  <edu.icon size={28} className={`${edu.color}400`} />
                </div>
                <span className={`text-xs font-semibold ${edu.color}400`}>{edu.period}</span>
                <h3 className="text-xl font-bold text-white mt-2 mb-1">{edu.title}</h3>
                <p className="text-slate-300 dark:text-slate-300 text-sm">{edu.org}</p>
                {edu.detail && (
                  <div className={`pt-2 text-xs font-semibold ${edu.color}300`}>{edu.detail}</div>
                )}
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            className="max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <GlassCard className="p-8 rounded-3xl">
              <h3 className="text-xl font-bold text-white flex items-center gap-2 justify-center mb-6">
                <Award className="text-indigo-400" size={24} /> Key Achievements
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: Star, color: "amber", title: "Special Award for Social Media Marketing", desc: "Recognized for top contribution to social media marketing during CSE Fest 2025." },
                  { icon: Code, color: "indigo", title: "CSE Fest 2025 Programming Contest", desc: "Participated in the university programming contest in a competitive team of 4." },
                ].map((ach, i) => (
                  <motion.div 
                    key={i}
                    className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 flex items-start gap-3 text-left"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    whileHover={{ x: 4 }}
                  >
                    <div className={`w-10 h-10 rounded-xl ${ach.color}600/20 flex items-center justify-center shrink-0`}>
                      <ach.icon size={20} className={`${ach.color}400`} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white text-sm">{ach.title}</h4>
                      <p className="text-slate-400 text-xs mt-1">{ach.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto space-y-16">
          <SectionTitle title="GET IN TOUCH" subtitle="Let's connect for software engineering, IT internships, or collaborative projects." />
          
          <motion.div 
            className="grid grid-cols-1 lg:grid-cols-12 gap-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div 
              className="lg:col-span-5 space-y-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <GlassCard className="space-y-6">
                <h3 className="text-2xl font-bold text-white">Contact Information</h3>
                <p className="text-slate-300 dark:text-slate-300 text-sm leading-relaxed">
                  Feel free to reach out via email, phone, or LinkedIn. I am actively seeking 
                  entry-level and internship opportunities in software and IT.
                </p>

                <div className="space-y-4 pt-2 text-sm text-slate-300 dark:text-slate-300">
                  <a href="mailto:mdjisanahamedabdullah@gmail.com" className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-indigo-500/50 transition-all group">
                    <motion.div 
                      className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center"
                      whileHover={{ scale: 1.1 }}
                    >
                      <Mail size={20} />
                    </motion.div>
                    <div>
                      <span className="text-xs text-slate-400 block">Email Me</span>
                      <span className="font-medium text-white">mdjisanahamedabdullah@gmail.com</span>
                    </div>
                  </a>

                  <a href="tel:+8801742043500" className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-indigo-500/50 transition-all group">
                    <motion.div 
                      className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center"
                      whileHover={{ scale: 1.1 }}
                    >
                      <Phone size={20} />
                    </motion.div>
                    <div>
                      <span className="text-xs text-slate-400 block">Call Me</span>
                      <span className="font-medium text-white">+880 1742-043500</span>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                    <motion.div 
                      className="w-10 h-10 rounded-xl bg-pink-600/20 text-pink-400 flex items-center justify-center"
                      whileHover={{ scale: 1.1 }}
                    >
                      <MapPin size={20} />
                    </motion.div>
                    <div>
                      <span className="text-xs text-slate-400 block">Location</span>
                      <span className="font-medium text-white">31/3 Jahidur Rahman Shorok, 9100 Khulna, Bangladesh</span>
                    </div>
                  </div>
                </div>
              </GlassCard>

              <div className="flex flex-wrap gap-3">
                <SocialLink href="https://github.com/mdjisanahamedabdullah" icon={GithubIcon} label="GitHub" color="text-slate-400 hover:text-indigo-400" isDark={isDark} />
                <SocialLink href="https://linkedin.com/in/md-jisan-ahamed-abdullah7b2501379" icon={LinkedinIcon} label="LinkedIn" color="text-slate-400 hover:text-indigo-400" isDark={isDark} />
                <SocialLink href="https://x.com/mdjisanahamed01" icon={TwitterIcon} label="Twitter/X" color="text-slate-400 hover:text-indigo-400" isDark={isDark} />
                <SocialLink href="https://www.facebook.com/mdjisanahamed.abdullah" icon={FacebookIcon} label="Facebook" color="text-slate-400 hover:text-indigo-400" isDark={isDark} />
                <SocialLink href="https://www.instagram.com/mdjisanahamed.abdullah/" icon={InstagramIcon} label="Instagram" color="text-slate-400 hover:text-indigo-400" isDark={isDark} />
                <SocialLink href="https://www.threads.com/@mdjisanahamed.abdullah" icon={ThreadsIcon} label="Threads" color="text-slate-400 hover:text-indigo-400" isDark={isDark} />
                <SocialLink href="https://wa.me/mdjisanahamed.abdullah" icon={WhatsAppIcon} label="WhatsApp" color="text-slate-400 hover:text-indigo-400" isDark={isDark} />
                <SocialLink href="mailto:mdjisanahamedabdullah@gmail.com" icon={Mail} label="Email" color="text-slate-400 hover:text-indigo-400" isDark={isDark} />
              </div>
            </motion.div>

            <motion.div 
              className="lg:col-span-7"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <ContactForm />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-900 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">© {new Date().getFullYear()} Md. Jisan Ahamed. All rights reserved.</p>
          <div className="flex items-center gap-4">
              <SocialLink href="https://github.com/mdjisanahamedabdullah" icon={GithubIcon} label="GitHub" color="text-slate-500 hover:text-indigo-400" isDark={isDark} />
              <SocialLink href="https://linkedin.com/in/md-jisan-ahamed-abdullah7b2501379" icon={LinkedinIcon} label="LinkedIn" color="text-slate-500 hover:text-indigo-400" isDark={isDark} />
              <SocialLink href="https://x.com/mdjisanahamed01" icon={TwitterIcon} label="Twitter/X" color="text-slate-500 hover:text-indigo-400" isDark={isDark} />
              <SocialLink href="https://www.facebook.com/mdjisanahamed.abdullah" icon={FacebookIcon} label="Facebook" color="text-slate-500 hover:text-indigo-400" isDark={isDark} />
              <SocialLink href="https://www.instagram.com/mdjisanahamed.abdullah/" icon={InstagramIcon} label="Instagram" color="text-slate-500 hover:text-indigo-400" isDark={isDark} />
              <SocialLink href="https://www.threads.com/@mdjisanahamed.abdullah" icon={ThreadsIcon} label="Threads" color="text-slate-500 hover:text-indigo-400" isDark={isDark} />
              <SocialLink href="https://wa.me/mdjisanahamed.abdullah" icon={WhatsAppIcon} label="WhatsApp" color="text-slate-500 hover:text-indigo-400" isDark={isDark} />
              <a href="mailto:mdjisanahamedabdullah@gmail.com" className="text-slate-500 hover:text-indigo-400 transition-colors text-sm">Email</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Toast Container */}
      <Toaster 
        position="bottom-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'rgba(30, 41, 59, 0.95)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            color: '#f8fafc',
            borderRadius: '12px',
            padding: '16px',
          },
          success: {
            iconTheme: {
              primary: '#22c55e',
              secondary: '#f8fafc',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#f8fafc',
            },
          },
        }}
      />
    </div>
  );
}
