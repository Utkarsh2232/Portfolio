import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { ArrowUpRight, ArrowDown, ArrowUp, Mail, Phone, Copy, Check, Menu, X, Terminal, Cpu, Code2, Sparkles, Brain, Eye, MessageSquare, Layers, Globe, Wrench, Trophy, GraduationCap, MapPin, Send, ExternalLink, Lock, ScanLine, ChevronRight, AlertCircle } from "lucide-react";

const Github = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

const Linkedin = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
  </svg>
);


// =============================================================================
// 1. CENTRALIZED CONFIGURATION (Edit everything here easily!)
// =============================================================================
const PORTFOLIO_CONFIG = {
  personal: {
    fullName: 'Utkarsh Srivastava',
    monogram: 'US.',
    role: 'Aspiring AI/ML Engineer | Computer Science Student | Creative Developer',
    microIntro: 'Computer Science × Artificial Intelligence × Creativity',
    availability: 'AVAILABLE FOR OPPORTUNITIES',
    heroHeading: 'Building Intelligent Experiences Through Code.',
    heroDescription:
      "Hey, I'm Utkarsh Srivastava — an aspiring AI/ML Engineer passionate about artificial intelligence, machine learning, software development, and building technology that makes a difference.",
    location: 'India',
    email: 'utkarshsrivastava.1511@gmail.com',
    phone: '+91 9264474992',
    phoneHref: 'tel:+919264474992',
    tagline: 'Designed with curiosity. Built with code.',
  },

  socials: {
    github: 'https://github.com/Utkarsh2232',
    linkedin: 'https://linkedin.com/in/utkarsh-srivastava-300173315',
    email: 'mailto:utkarshsrivastava.1511@gmail.com',
  },

  about: {
    heading: 'Beyond the Code.',
    paragraphs: [
      "I'm a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Sikkim Manipal Institute of Technology.",
      'I enjoy exploring the intersection of intelligent systems, software engineering, and creative development. From building deep-learning-based recognition systems to experimenting with personal AI assistants, I love turning ideas into practical projects.',
      "I'm continuously learning, experimenting, and improving my ability to build meaningful technology.",
    ],
    highlights: [
      {
        number: '01',
        title: 'AI & Machine Learning',
        description:
          'Exploring intelligent systems, neural networks, computer vision, NLP, and emerging AI technologies.',
        icon: 'Brain',
      },
      {
        number: '02',
        title: 'Software Development',
        description:
          'Building applications, experimenting with modern web technologies, and solving programming challenges.',
        icon: 'Code2',
      },
      {
        number: '03',
        title: 'Innovation & Creativity',
        description:
          'Turning concepts into real-world projects through experimentation, design, and problem-solving.',
        icon: 'Sparkles',
      },
    ],
  },

  skills: [
    // Programming
    { name: 'Python', category: 'Programming', icon: 'Terminal' },
    { name: 'C', category: 'Programming', icon: 'Cpu' },
    { name: 'JavaScript', category: 'Programming', icon: 'Code2' },

    // AI & Machine Learning
    { name: 'Machine Learning', category: 'AI & Machine Learning', icon: 'Brain' },
    { name: 'Deep Learning', category: 'AI & Machine Learning', icon: 'Layers' },
    { name: 'Computer Vision', category: 'AI & Machine Learning', icon: 'Eye' },
    { name: 'Natural Language Processing', category: 'AI & Machine Learning', icon: 'MessageSquare' },
    { name: 'OCR', category: 'AI & Machine Learning', icon: 'ScanLine' },
    { name: 'TensorFlow', category: 'AI & Machine Learning', icon: 'Cpu' },
    { name: 'Keras', category: 'AI & Machine Learning', icon: 'Brain' },
    { name: 'OpenCV', category: 'AI & Machine Learning', icon: 'Eye' },
    { name: 'NumPy', category: 'AI & Machine Learning', icon: 'Layers' },

    // Web Development
    { name: 'HTML', category: 'Web Development', icon: 'Globe' },
    { name: 'CSS', category: 'Web Development', icon: 'Sparkles' },
    { name: 'JavaScript', category: 'Web Development', icon: 'Code2' },
    { name: 'React', category: 'Web Development', icon: 'Layers' },

    // Tools & Platforms
    { name: 'Git', category: 'Tools & Platforms', icon: 'Wrench' },
    { name: 'GitHub', category: 'Tools & Platforms', icon: 'Github' },
    { name: 'VS Code', category: 'Tools & Platforms', icon: 'Code2' },
    { name: 'Google Colab', category: 'Tools & Platforms', icon: 'Cpu' },
    { name: 'Ollama', category: 'Tools & Platforms', icon: 'Terminal' },
  ],

  projects: [
    {
      id: 'ocr-devanagari',
      name: 'Optical Character Recognition for Devanagari Script',
      category: 'Artificial Intelligence / Computer Vision',
      description:
        'An intelligent character recognition system designed to recognize Devanagari script characters and digits using deep learning techniques.',
      tech: ['Python', 'TensorFlow', 'Keras', 'CNN', 'OpenCV', 'NumPy'],
      achievement: '99.31% Test Accuracy',
      githubUrl:
        'https://github.com/Utkarsh2232/Optical-Character-Recognition-For-Devanagari-Script',
      liveUrl: null,
      thumbnailType: 'ocr',
    },
    {
      id: 'eklavya-ai',
      name: 'Eklavya – Personal AI Assistant',
      category: 'Artificial Intelligence / Generative AI',
      description:
        'Eklavya is a personal AI assistant project focused on conversational AI and locally running language models.',
      features: [
        'Local LLM integration',
        'AI-powered conversations',
        'Interactive assistant interface',
        'Modern conversational experience',
      ],
      tech: ['Python', 'Ollama', 'Llama 3.2', 'React', 'Vite'],
      achievement: null,
      githubUrl: null, // Configurable: set a URL when repository is public
      liveUrl: null,
      thumbnailType: 'eklavya',
    },
    {
      id: 'creative-web',
      name: 'Creative Web Development',
      category: 'Frontend Development',
      description:
        'A collection of creative web development experiments focused on modern interfaces, responsive design, and interactive digital experiences.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      achievement: null,
      githubUrl: 'https://github.com/Utkarsh2232',
      liveUrl: null,
      thumbnailType: 'web',
    },
  ],

  experience: [
    {
      id: 'encoders-hackathon',
      title: 'Encoders Hackathon – Runner-up',
      organization: 'Competitive Engineering & AI',
      period: 'Achievement',
      description:
        'Secured Runner-up position at the Encoders Hackathon by building a practical, well-engineered technical solution under tight time constraints.',
      icon: 'Trophy',
    },
    {
      id: 'smit-btech',
      title: 'B.Tech in Computer Science and Engineering (AI & ML)',
      organization: 'Sikkim Manipal Institute of Technology (SMIT)',
      period: 'Currently Pursuing – Third Year',
      description:
        'Specializing in Artificial Intelligence and Machine Learning with a focus on deep learning, computer vision, NLP, and modern software development.',
      icon: 'GraduationCap',
    },
  ],

  education: {
    institution: 'Sikkim Manipal Institute of Technology (SMIT)',
    degree: 'Bachelor of Technology (B.Tech)',
    specialization:
      'Computer Science and Engineering – Artificial Intelligence and Machine Learning',
    status: 'Currently pursuing – Third Year',
    location: 'India',
  },

  brandStatements: [
    'Think beyond the obvious.',
    'Experiment without limits.',
    'Build things that matter.',
  ],

  terminalLines: [
    { text: '$ python init_assistant.py --model llama3.2', type: 'cmd' },
    { text: 'import tensorflow as tf', type: 'code' },
    { text: 'from eklavya.core import NeuralEngine', type: 'code' },
    { text: '[✓] TensorFlow GPU backend ready', type: 'success' },
    { text: '[✓] Devanagari OCR model loaded (99.31% acc)', type: 'success' },
    { text: '[✓] Ollama local LLM connected: llama3.2', type: 'success' },
    { text: '> System status: Ready to build intelligent experiences.', type: 'accent' },
  ],
};

// Icon helper mapper
const IconMap = {
  Brain,
  Code2,
  Sparkles,
  Terminal,
  Cpu,
  Layers,
  Eye,
  MessageSquare,
  ScanLine,
  Globe,
  Wrench,
  Github,
  Trophy,
  GraduationCap,
};

function DynamicIcon({ name, className = 'w-5 h-5' }) {
  const Component = IconMap[name] || Sparkles;
  return <Component className={className} />;
}

// =============================================================================
// 2. HOOKS (Scroll Reveal, Reduced Motion, Active Section)
// =============================================================================
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return reduced;
}

function RevealOnScroll({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
      }}
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </div>
  );
}

// =============================================================================
// 3. CUSTOM GLOBAL STYLES (Fonts, Keyframes, Noise Overlay, Grid)
// =============================================================================
function GlobalStyles() {
  useEffect(() => {
    // Dynamically inject Google Fonts (Space Grotesk, Inter, JetBrains Mono)
    const linkId = 'utkarsh-portfolio-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@400;500;600;700&display=swap';
      document.head.appendChild(link);
    }
    document.title = 'Utkarsh Srivastava | AI/ML Engineer & Developer';
  }, []);

  return (
    <style>{`
      :root {
        --bg-primary: #08090D;
        --bg-secondary: #111318;
        --accent-blue: #5B8CFF;
        --accent-purple: #9B6BFF;
        --text-primary: #FFFFFF;
        --text-secondary: #A1A1AA;
        --border-subtle: rgba(255, 255, 255, 0.1);
      }

      html {
        scroll-behavior: smooth;
        background-color: #08090D;
        color: #FFFFFF;
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        overflow-x: hidden;
      }

      body {
        background-color: #08090D;
        color: #FFFFFF;
        overflow-x: hidden;
        margin: 0;
        padding: 0;
      }

      .font-display {
        font-family: 'Space Grotesk', sans-serif;
      }

      .font-mono-code {
        font-family: 'JetBrains Mono', monospace;
      }

      /* Subtle Film Noise Overlay */
      .noise-overlay {
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.04'/%3E%3C/svg%3E");
        pointer-events: none;
      }

      /* Subtle Animated Grid Background */
      .bg-grid {
        background-size: 64px 64px;
        background-image:
          linear-gradient(to right, rgba(255, 255, 255, 0.035) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
      }

      /* AI Orb Animations */
      @keyframes orbSpin {
        0% { transform: rotateX(65deg) rotateY(0deg) rotateZ(0deg); }
        100% { transform: rotateX(65deg) rotateY(360deg) rotateZ(360deg); }
      }
      @keyframes orbSpinReverse {
        0% { transform: rotateX(-55deg) rotateY(360deg) rotateZ(0deg); }
        100% { transform: rotateX(-55deg) rotateY(0deg) rotateZ(-360deg); }
      }
      @keyframes orbPulse {
        0%, 100% { transform: scale(1); opacity: 0.75; }
        50% { transform: scale(1.08); opacity: 1; }
      }
      @keyframes scanLine {
        0% { top: 8%; opacity: 0; }
        15% { opacity: 1; }
        85% { opacity: 1; }
        100% { top: 92%; opacity: 0; }
      }
      @keyframes floatSlow {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
      }
      @keyframes blinkCursor {
        0%, 100% { opacity: 1; }
        50% { opacity: 0; }
      }

      .animate-orb-spin { animation: orbSpin 18s linear infinite; }
      .animate-orb-spin-rev { animation: orbSpinReverse 24s linear infinite; }
      .animate-orb-pulse { animation: orbPulse 6s ease-in-out infinite; }
      .animate-scan { animation: scanLine 3.2s ease-in-out infinite; }
      .animate-float { animation: floatSlow 6s ease-in-out infinite; }
      .animate-cursor { animation: blinkCursor 1s step-end infinite; }

      /* Respect Reduced Motion */
      @media (prefers-reduced-motion: reduce) {
        .animate-orb-spin,
        .animate-orb-spin-rev,
        .animate-orb-pulse,
        .animate-scan,
        .animate-float {
          animation: none !important;
        }
        html {
          scroll-behavior: auto;
        }
      }

      /* Custom Scrollbar */
      ::-webkit-scrollbar {
        width: 8px;
      }
      ::-webkit-scrollbar-track {
        background: #08090D;
      }
      ::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.14);
        border-radius: 4px;
      }
      ::-webkit-scrollbar-thumb:hover {
        background: rgba(91, 140, 255, 0.45);
      }

      /* Glass card */
      .glass-panel {
        background: rgba(17, 19, 24, 0.65);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        border: 1px solid rgba(255, 255, 255, 0.09);
      }
    `}</style>
  );
}

// =============================================================================
// 4. LOADING SCREEN (Animated US. Monogram)
// =============================================================================
function LoadingScreen({ onComplete }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFading(true), 850);
    const t2 = setTimeout(() => onComplete(), 1350);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#08090D] transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center gap-4">
        <div className="absolute -inset-12 rounded-full bg-gradient-to-tr from-[#5B8CFF]/20 to-[#9B6BFF]/20 blur-2xl" />
        <div className="relative font-display text-5xl sm:text-6xl font-bold tracking-tighter text-white">
          US<span className="text-[#5B8CFF]">.</span>
        </div>
        <div className="relative w-32 h-[2px] bg-white/10 overflow-hidden rounded-full">
          <div className="h-full w-full bg-gradient-to-r from-[#5B8CFF] to-[#9B6BFF] origin-left animate-[pulse_1s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// 5. CUSTOM GLOWING CURSOR FOLLOWER (Desktop Only)
// =============================================================================
function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    // Only show on non-touch desktop pointers
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reducedMotion]);

  if (!visible || reducedMotion) return null;

  return (
    <div
      className="fixed top-0 left-0 pointer-events-none z-40 hidden md:block transition-transform duration-150 ease-out"
      style={{
        transform: `translate3d(${pos.x - 160}px, ${pos.y - 160}px, 0)`,
      }}
    >
      <div className="w-[320px] h-[320px] rounded-full bg-[radial-gradient(circle,rgba(91,140,255,0.09)_0%,rgba(155,107,255,0.04)_40%,transparent_70%)]" />
    </div>
  );
}

// =============================================================================
// 6. INTERACTIVE PARTICLE CANVAS (Hero Background)
// =============================================================================
function ParticleNetwork() {
  const canvasRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let width = (canvas.width = canvas.parentElement.offsetWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight);

    const particleCount = Math.min(55, Math.floor((width * height) / 22000));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 1.6 + 0.6,
      color: Math.random() > 0.5 ? '91, 140, 255' : '155, 107, 255',
    }));

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, 0.55)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(91, 140, 255, ${(1 - dist / 130) * 0.14})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
    />
  );
}

// =============================================================================
// 7. FLOATING DEVELOPER TERMINAL
// =============================================================================
function DeveloperTerminal() {
  const [visibleCount, setVisibleCount] = useState(1);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setVisibleCount(PORTFOLIO_CONFIG.terminalLines.length);
      return;
    }
    const interval = setInterval(() => {
      setVisibleCount((prev) =>
        prev < PORTFOLIO_CONFIG.terminalLines.length ? prev + 1 : prev
      );
    }, 650);
    return () => clearInterval(interval);
  }, [reducedMotion]);

  return (
    <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl shadow-black/60 w-full max-w-md border border-white/10">
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-white/[0.03] border-b border-white/[0.08]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
        </div>
        <div className="font-mono-code text-[11px] text-[#A1A1AA] flex items-center gap-1.5">
          <Terminal className="w-3 h-3 text-[#5B8CFF]" />
          utkarsh@ai-workspace:~
        </div>
        <div className="w-8" />
      </div>

      {/* Terminal Body */}
      <div className="p-4 sm:p-5 font-mono-code text-xs leading-relaxed space-y-2 text-left min-h-[190px]">
        {PORTFOLIO_CONFIG.terminalLines.slice(0, visibleCount).map((line, i) => {
          let color = 'text-[#E4E4E7]';
          if (line.type === 'cmd') color = 'text-white font-medium';
          if (line.type === 'code') color = 'text-[#9B6BFF]';
          if (line.type === 'success') color = 'text-emerald-400';
          if (line.type === 'accent') color = 'text-[#5B8CFF]';
          return (
            <div key={i} className={`${color} break-words`}>
              {line.text}
            </div>
          );
        })}
        <div className="inline-block w-2 h-3.5 bg-[#5B8CFF] animate-cursor align-middle" />
      </div>
    </div>
  );
}

// =============================================================================
// 8. CUSTOM PROJECT THUMBNAILS (Rich SVG / CSS Visuals)
// =============================================================================
function ProjectThumbnail({ type }) {
  if (type === 'ocr') {
    const glyphs = [
      { char: 'अ', label: 'A', conf: '99.4%' },
      { char: 'क', label: 'KA', conf: '99.6%' },
      { char: 'ज्ञ', label: 'GYA', conf: '98.9%' },
      { char: '१', label: '1', conf: '99.8%' },
    ];
    return (
      <div className="relative w-full h-56 sm:h-64 bg-[#0B0D14] overflow-hidden flex flex-col justify-between p-5 border-b border-white/10">
        {/* Background grid */}
        <div className="absolute inset-0 bg-grid opacity-60" />
        {/* Scanning laser line */}
        <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#5B8CFF] to-transparent shadow-[0_0_16px_#5B8CFF] animate-scan z-20" />

        {/* Header bar */}
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono-code text-[#A1A1AA]">
          <span className="flex items-center gap-1.5 text-[#5B8CFF]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5B8CFF] animate-pulse" />
            CNN_INFERENCE_ACTIVE
          </span>
          <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            ACC: 99.31%
          </span>
        </div>

        {/* Devanagari Glyphs with Bounding Boxes */}
        <div className="relative z-10 grid grid-cols-4 gap-2.5 sm:gap-3 my-auto">
          {glyphs.map((g) => (
            <div
              key={g.label}
              className="relative rounded-lg bg-white/[0.03] border border-[#5B8CFF]/40 p-2 sm:p-3 flex flex-col items-center justify-center group-hover:border-[#9B6BFF]/70 transition-colors"
            >
              <span className="text-[9px] font-mono-code text-[#5B8CFF] self-start mb-1">
                {g.label}
              </span>
              <span className="text-2xl sm:text-3xl font-semibold text-white">
                {g.char}
              </span>
              <span className="text-[9px] font-mono-code text-emerald-400 mt-1">
                {g.conf}
              </span>
            </div>
          ))}
        </div>

        {/* Footer matrix hint */}
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono-code text-[#A1A1AA]/70">
          <span>CONV2D • RELU • MAXPOOL</span>
          <span>DEVANAGARI_SCRIPT</span>
        </div>
      </div>
    );
  }

  if (type === 'eklavya') {
    return (
      <div className="relative w-full h-56 sm:h-64 bg-[#0B0D14] overflow-hidden flex flex-col justify-between p-5 border-b border-white/10">
        <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#9B6BFF]/20 blur-3xl" />
        <div className="absolute -bottom-12 -left-12 w-40 h-40 rounded-full bg-[#5B8CFF]/20 blur-3xl" />

        {/* Status header */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#5B8CFF] to-[#9B6BFF] flex items-center justify-center shadow-[0_0_12px_rgba(155,107,255,0.5)]">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <span className="font-display font-semibold text-xs text-white tracking-wide">
              EKLAVYA AI
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono-code bg-[#9B6BFF]/15 border border-[#9B6BFF]/30 text-[#C4B5FD]">
            Ollama • Llama 3.2
          </span>
        </div>

        {/* Chat Preview */}
        <div className="relative z-10 space-y-2.5 my-auto">
          <div className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-white/[0.06] border border-white/10 px-3 py-2 text-[11px] text-[#E4E4E7]">
            Summarize local LLM architecture briefly.
          </div>
          <div className="mr-auto max-w-[88%] rounded-2xl rounded-tl-sm bg-gradient-to-r from-[#5B8CFF]/15 to-[#9B6BFF]/15 border border-[#5B8CFF]/30 px-3 py-2 text-[11px] text-white leading-relaxed">
            Running <span className="text-[#5B8CFF] font-mono-code">Llama 3.2</span> locally via Ollama keeps inference private, fast, and offline-capable.
          </div>
        </div>

        {/* Bottom input bar mock */}
        <div className="relative z-10 flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-[10px] font-mono-code text-[#A1A1AA]">
          <span>Ask Eklavya anything...</span>
          <span className="flex items-center gap-1 text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            LOCAL
          </span>
        </div>
      </div>
    );
  }

  // Creative Web Development
  return (
    <div className="relative w-full h-56 sm:h-64 bg-[#0B0D14] overflow-hidden flex items-center justify-center p-5 border-b border-white/10">
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="absolute w-48 h-48 rounded-full bg-[#5B8CFF]/15 blur-3xl" />

      {/* Layered glass UI cards */}
      <div className="relative w-full max-w-[260px] h-36">
        <div className="absolute inset-0 translate-x-4 translate-y-3 rounded-xl bg-white/[0.03] border border-white/10 rotate-3 transition-transform duration-500 group-hover:rotate-6 group-hover:translate-x-5" />
        <div className="absolute inset-0 -translate-x-2 translate-y-1.5 rounded-xl bg-[#111318]/80 border border-[#5B8CFF]/30 -rotate-2 transition-transform duration-500 group-hover:-rotate-3" />
        <div className="relative h-full rounded-xl bg-[#111318]/95 border border-white/15 p-3.5 flex flex-col justify-between shadow-2xl">
          <div className="flex items-center justify-between">
            <div className="flex gap-1">
              <span className="w-2 h-2 rounded-full bg-white/20" />
              <span className="w-2 h-2 rounded-full bg-white/20" />
              <span className="w-2 h-2 rounded-full bg-white/20" />
            </div>
            <span className="font-mono-code text-[9px] text-[#5B8CFF]">
              responsive.ui
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto">
            <div className="col-span-2 h-10 rounded-lg bg-gradient-to-br from-[#5B8CFF]/20 to-[#9B6BFF]/20 border border-white/10" />
            <div className="col-span-1 h-10 rounded-lg bg-white/[0.05] border border-white/10" />
            <div className="col-span-1 h-6 rounded bg-white/[0.04]" />
            <div className="col-span-2 h-6 rounded bg-white/[0.06]" />
          </div>
          <div className="flex items-center justify-between text-[9px] font-mono-code text-[#A1A1AA]">
            <span>&lt;Interactive /&gt;</span>
            <span className="text-[#9B6BFF]">60 FPS</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// 9. 3D TILT PROJECT CARD
// =============================================================================
function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  const reducedMotion = usePrefersReducedMotion();

  const handleMouseMove = (e) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01,1.01,1.01)`);
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
  };

  return (
    <RevealOnScroll delay={index * 100}>
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transform, transition: 'transform 220ms ease-out' }}
        className="group relative h-full flex flex-col glass-panel rounded-2xl overflow-hidden border border-white/10 hover:border-[#5B8CFF]/40 transition-colors shadow-xl"
      >
        <ProjectThumbnail type={project.thumbnailType} />

        <div className="p-6 sm:p-7 flex flex-col flex-1">
          {/* Category & Achievement */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-mono-code text-[11px] uppercase tracking-wider text-[#5B8CFF]">
              {project.category}
            </span>
            {project.achievement && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <Trophy className="w-3 h-3" />
                {project.achievement}
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mb-3 leading-snug">
            {project.name}
          </h3>

          {/* Description */}
          <p className="text-sm text-[#A1A1AA] leading-relaxed mb-4">
            {project.description}
          </p>

          {/* Optional Features */}
          {project.features && project.features.length > 0 && (
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-5 text-xs text-[#D4D4D8]">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#9B6BFF] shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Tech badges */}
          <div className="flex flex-wrap gap-2 mt-auto pt-3 mb-6">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-md text-[11px] font-mono-code bg-white/[0.04] border border-white/10 text-[#E4E4E7]"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/[0.08]">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-white text-[#08090D] hover:bg-[#5B8CFF] hover:text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                View on GitHub
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-white/[0.04] border border-white/10 text-[#A1A1AA] cursor-default">
                <Lock className="w-3.5 h-3.5" />
                Private / Local Build
              </span>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium border border-white/15 text-white hover:border-[#5B8CFF] hover:text-[#5B8CFF] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </RevealOnScroll>
  );
}

// =============================================================================
// 10. MAIN APPLICATION COMPONENT
// =============================================================================
export default function App() {
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [heroMouse, setHeroMouse] = useState({ x: 50, y: 40 });
  const [activeSkillCategory, setActiveSkillCategory] = useState('All');
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  const navItems = useMemo(
    () => [
      { id: 'home', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'skills', label: 'Skills' },
      { id: 'projects', label: 'Projects' },
      { id: 'experience', label: 'Experience' },
      { id: 'contact', label: 'Contact' },
    ],
    []
  );

  const skillCategories = useMemo(
    () => [
      'All',
      'Programming',
      'AI & Machine Learning',
      'Web Development',
      'Tools & Platforms',
    ],
    []
  );

  const filteredSkills = useMemo(() => {
    if (activeSkillCategory === 'All') return PORTFOLIO_CONFIG.skills;
    return PORTFOLIO_CONFIG.skills.filter(
      (s) => s.category === activeSkillCategory
    );
  }, [activeSkillCategory]);

  // Scroll tracking (progress bar, navbar glass, back-to-top, active section)
  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollY > 24);
      setShowBackToTop(scrollY > 500);
      setScrollProgress(docHeight > 0 ? (scrollY / docHeight) * 100 : 0);

      // Update active nav item
      const sections = navItems.map((n) => document.getElementById(n.id));
      let current = 'home';
      for (const sec of sections) {
        if (sec && sec.getBoundingClientRect().top <= 160) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [navItems]);

  const scrollToSection = useCallback((id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setHeroMouse({ x, y });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.personal.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback gracefully if clipboard API is restricted
      setCopiedEmail(false);
    }
  };

  const validateAndSubmitForm = (e) => {
    e.preventDefault();
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Please enter your full name.';
    if (!formData.email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) errors.subject = 'Please add a subject.';
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = 'Please enter a message (at least 10 characters).';
    }

    setFormErrors(errors);
    if (Object.keys(errors).length === 0) {
      setFormSubmitted(true);
    }
  };

  const composedMailtoUrl = useMemo(() => {
    const subject = encodeURIComponent(
      formData.subject || 'Portfolio Inquiry'
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    return `mailto:${PORTFOLIO_CONFIG.personal.email}?subject=${subject}&body=${body}`;
  }, [formData]);

  const currentYear = new Date().getFullYear();

  return (
    <div className="relative min-h-screen bg-[#08090D] text-white selection:bg-[#5B8CFF]/30 selection:text-white">
      <GlobalStyles />
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}

      {/* Subtle Noise Texture Overlay */}
      <div className="noise-overlay fixed inset-0 z-30" />

      {/* Desktop Glowing Cursor */}
      <CustomCursor />

      {/* Top Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-[60] bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-[#5B8CFF] to-[#9B6BFF] transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* ================================================================= */}
      {/* 1. FLOATING NAVIGATION BAR                                        */}
      {/* ================================================================= */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#08090D]/80 backdrop-blur-md border-b border-white/[0.08] py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Left: US. Monogram */}
          <button
            onClick={() => scrollToSection('home')}
            className="font-display text-2xl font-bold tracking-tighter text-white hover:opacity-90 transition-opacity cursor-pointer"
            aria-label="Go to top"
          >
            {PORTFOLIO_CONFIG.personal.monogram.replace('.', '')}
            <span className="text-[#5B8CFF]">.</span>
          </button>

          {/* Right: Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 p-1 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-md">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'text-white bg-white/[0.1]'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#5B8CFF]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-white/[0.05] border border-white/10 text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 mx-4 rounded-2xl glass-panel border border-white/10 p-4 space-y-1 shadow-2xl">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-[#5B8CFF]/15 text-white border border-[#5B8CFF]/30'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ================================================================= */}
      {/* 2. HERO SECTION (Full-screen Cinematic)                           */}
      {/* ================================================================= */}
      <section
        id="home"
        onMouseMove={handleHeroMouseMove}
        className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-grid"
      >
        {/* Mouse-following radial spotlight */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(600px circle at ${heroMouse.x}% ${heroMouse.y}%, rgba(91,140,255,0.12), rgba(155,107,255,0.05) 35%, transparent 70%)`,
          }}
        />

        {/* Ambient lighting glows */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-[#5B8CFF]/15 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-[#9B6BFF]/15 blur-[120px] pointer-events-none" />

        {/* Interactive Particle Network Canvas */}
        <ParticleNetwork />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Intro Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="font-mono-code text-[11px] tracking-widest text-[#E4E4E7]">
                {PORTFOLIO_CONFIG.personal.availability}
              </span>
            </div>

            {/* Micro-intro */}
            <p className="font-mono-code text-xs sm:text-sm text-[#5B8CFF] tracking-wide">
              {PORTFOLIO_CONFIG.personal.microIntro}
            </p>

            {/* Main Heading */}
            <h1 className="font-display text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.06] text-white">
              Building{' '}
              <span className="bg-gradient-to-r from-[#5B8CFF] via-[#7B7BFF] to-[#9B6BFF] bg-clip-text text-transparent">
                Intelligent
              </span>{' '}
              Experiences Through Code.
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-[#A1A1AA] max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {PORTFOLIO_CONFIG.personal.heroDescription}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => scrollToSection('projects')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-medium text-sm bg-white text-[#08090D] hover:bg-[#5B8CFF] hover:text-white transition-all duration-300 shadow-[0_0_24px_rgba(91,140,255,0.25)] cursor-pointer"
              >
                Explore My Work
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-medium text-sm bg-white/[0.04] border border-white/15 text-white hover:border-[#5B8CFF]/60 hover:bg-white/[0.08] transition-all duration-300 cursor-pointer"
              >
                Let's Connect
              </button>
            </div>
          </div>

          {/* Right Column: Futuristic AI Orb + Floating Developer Terminal */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center gap-8">
            {/* Glowing 3D AI Orb */}
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#5B8CFF]/35 to-[#9B6BFF]/35 blur-2xl animate-orb-pulse" />
              {/* Outer Orbital Ring */}
              <div className="absolute inset-2 rounded-full border border-[#5B8CFF]/40 animate-orb-spin" />
              {/* Inner Orbital Ring */}
              <div className="absolute inset-6 rounded-full border border-[#9B6BFF]/50 animate-orb-spin-rev" />
              {/* Core Sphere */}
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[radial-gradient(circle_at_30%_30%,#ffffff_0%,#5B8CFF_32%,#9B6BFF_68%,#08090D_100%)] shadow-[0_0_50px_rgba(91,140,255,0.55)]" />
            </div>

            {/* Floating Terminal Widget */}
            <div className="w-full flex justify-center animate-float">
              <DeveloperTerminal />
            </div>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <button
          onClick={() => scrollToSection('about')}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
          aria-label="Scroll to About section"
        >
          <span className="font-mono-code text-[10px] tracking-widest uppercase">
            Scroll
          </span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </button>
      </section>

      {/* ================================================================= */}
      {/* 3. ABOUT ME SECTION                                               */}
      {/* ================================================================= */}
      <section id="about" className="relative py-24 sm:py-32 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-[#5B8CFF]" />
              <span className="font-mono-code text-xs uppercase tracking-widest text-[#5B8CFF]">
                About Me
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-12">
              {PORTFOLIO_CONFIG.about.heading}
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Narrative Paragraphs */}
            <RevealOnScroll className="lg:col-span-6 space-y-5">
              {PORTFOLIO_CONFIG.about.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed"
                >
                  {p}
                </p>
              ))}
              <div className="pt-4 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono-code bg-white/[0.04] border border-white/10 text-[#E4E4E7]">
                  <GraduationCap className="w-3.5 h-3.5 text-[#5B8CFF]" />
                  SMIT • B.Tech AI &amp; ML
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono-code bg-white/[0.04] border border-white/10 text-[#E4E4E7]">
                  <MapPin className="w-3.5 h-3.5 text-[#9B6BFF]" />
                  {PORTFOLIO_CONFIG.personal.location}
                </span>
              </div>
            </RevealOnScroll>

            {/* Right: 3 Numbered Highlight Cards */}
            <div className="lg:col-span-6 space-y-4">
              {PORTFOLIO_CONFIG.about.highlights.map((item, idx) => (
                <RevealOnScroll key={item.number} delay={idx * 100}>
                  <div className="group glass-panel rounded-2xl p-6 border border-white/10 hover:border-[#5B8CFF]/40 transition-all duration-300 hover:bg-white/[0.04]">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-[#5B8CFF]/15 to-[#9B6BFF]/15 border border-white/10 text-[#5B8CFF] group-hover:scale-105 transition-transform">
                        <DynamicIcon name={item.icon} className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-mono-code text-xs text-[#9B6BFF] mb-1">
                          {item.number} —
                        </div>
                        <h3 className="font-display text-lg font-semibold text-white mb-1.5">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#A1A1AA] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. TECHNICAL SKILLS SECTION                                       */}
      {/* ================================================================= */}
      <section
        id="skills"
        className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[#111318]/40 border-y border-white/[0.06]"
      >
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-[#9B6BFF]" />
              <span className="font-mono-code text-xs uppercase tracking-widest text-[#9B6BFF]">
                Capabilities
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-8">
              My Technical Arsenal.
            </h2>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2 mb-10">
              {skillCategories.map((cat) => {
                const active = activeSkillCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveSkillCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#5B8CFF] to-[#9B6BFF] text-white shadow-[0_0_20px_rgba(91,140,255,0.3)]'
                        : 'bg-white/[0.04] border border-white/10 text-[#A1A1AA] hover:text-white hover:border-white/25'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </RevealOnScroll>

          {/* Animated Skill Badges Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {filteredSkills.map((skill, idx) => (
              <RevealOnScroll key={`${skill.category}-${skill.name}-${idx}`} delay={idx * 25}>
                <div className="group flex items-center gap-3 p-4 rounded-xl glass-panel border border-white/10 hover:border-[#5B8CFF]/50 hover:bg-white/[0.05] transition-all duration-300">
                  <div className="p-2 rounded-lg bg-white/[0.04] text-[#5B8CFF] group-hover:text-[#9B6BFF] group-hover:scale-110 transition-all shrink-0">
                    <DynamicIcon name={skill.icon} className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-white truncate">
                      {skill.name}
                    </div>
                    <div className="text-[10px] font-mono-code text-[#A1A1AA] truncate">
                      {skill.category === 'AI & Machine Learning'
                        ? 'AI / ML'
                        : skill.category}
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. FEATURED PROJECTS SECTION                                      */}
      {/* ================================================================= */}
      <section id="projects" className="relative py-24 sm:py-32 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-[#5B8CFF]" />
              <span className="font-mono-code text-xs uppercase tracking-widest text-[#5B8CFF]">
                Selected Work
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
              Things I've Built.
            </h2>
            <p className="text-[#A1A1AA] max-w-2xl mb-12 text-sm sm:text-base">
              A showcase of deep learning models, local generative AI systems, and creative frontend experiments.
            </p>
          </RevealOnScroll>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {PORTFOLIO_CONFIG.projects.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. EXPERIENCE & ACHIEVEMENTS TIMELINE                             */}
      {/* ================================================================= */}
      <section
        id="experience"
        className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[#111318]/40 border-y border-white/[0.06]"
      >
        <div className="max-w-4xl mx-auto">
          <RevealOnScroll>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-[#9B6BFF]" />
              <span className="font-mono-code text-xs uppercase tracking-widest text-[#9B6BFF]">
                Journey
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-14">
              Milestones &amp; Achievements.
            </h2>
          </RevealOnScroll>

          <div className="relative pl-8 sm:pl-10 space-y-10 before:content-[''] before:absolute before:left-[11px] sm:before:left-[15px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[#5B8CFF] before:via-[#9B6BFF] before:to-white/10">
            {PORTFOLIO_CONFIG.experience.map((item, idx) => (
              <RevealOnScroll key={item.id} delay={idx * 120}>
                <div className="relative">
                  {/* Glowing Timeline Dot */}
                  <div className="absolute -left-8 sm:-left-10 top-1.5 w-6 h-6 rounded-full bg-[#08090D] border-2 border-[#5B8CFF] flex items-center justify-center shadow-[0_0_16px_rgba(91,140,255,0.6)]">
                    <div className="w-2 h-2 rounded-full bg-[#9B6BFF]" />
                  </div>

                  <div className="glass-panel rounded-2xl p-6 sm:p-7 border border-white/10 hover:border-[#5B8CFF]/40 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono-code text-xs text-[#5B8CFF]">
                        {item.period}
                      </span>
                      <span className="p-1.5 rounded-lg bg-white/[0.04] text-[#9B6BFF]">
                        <DynamicIcon name={item.icon} className="w-4 h-4" />
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm font-medium text-[#D4D4D8] mb-3">
                      {item.organization}
                    </p>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 7. EDUCATION SECTION                                              */}
      {/* ================================================================= */}
      <section id="education" className="relative py-24 px-5 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <RevealOnScroll>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-[#5B8CFF]" />
              <span className="font-mono-code text-xs uppercase tracking-widest text-[#5B8CFF]">
                Education
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-10">
              Academic Foundation.
            </h2>

            <div className="relative p-[1px] rounded-2xl bg-gradient-to-br from-[#5B8CFF]/50 via-white/10 to-[#9B6BFF]/50">
              <div className="rounded-2xl bg-[#111318] p-7 sm:p-9">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white mb-1">
                      {PORTFOLIO_CONFIG.education.institution}
                    </h3>
                    <p className="text-[#5B8CFF] font-medium text-sm sm:text-base">
                      {PORTFOLIO_CONFIG.education.degree}
                    </p>
                  </div>
                  <span className="self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono-code bg-[#9B6BFF]/15 border border-[#9B6BFF]/30 text-[#C4B5FD]">
                    {PORTFOLIO_CONFIG.education.status}
                  </span>
                </div>

                <p className="text-[#D4D4D8] text-sm sm:text-base leading-relaxed mb-5">
                  {PORTFOLIO_CONFIG.education.specialization}
                </p>

                <div className="flex items-center gap-2 text-xs font-mono-code text-[#A1A1AA]">
                  <MapPin className="w-3.5 h-3.5 text-[#5B8CFF]" />
                  {PORTFOLIO_CONFIG.education.location}
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 8. PERSONAL BRAND SECTION                                         */}
      {/* ================================================================= */}
      <section className="relative py-28 sm:py-36 px-5 sm:px-8 overflow-hidden bg-grid border-y border-white/[0.06]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(91,140,255,0.12)_0%,transparent_65%)] pointer-events-none" />
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <RevealOnScroll>
            <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-[#5B8CFF] mb-8">
              Curiosity Drives Innovation.
            </p>
          </RevealOnScroll>

          <div className="space-y-4 sm:space-y-6">
            {PORTFOLIO_CONFIG.brandStatements.map((statement, idx) => (
              <RevealOnScroll key={statement} delay={idx * 140}>
                <h3 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white/90 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#5B8CFF] hover:to-[#9B6BFF] transition-all duration-300 cursor-default">
                  {statement}
                </h3>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 9. CONTACT SECTION                                                */}
      {/* ================================================================= */}
      <section id="contact" className="relative py-24 sm:py-32 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-[#5B8CFF]" />
              <span className="font-mono-code text-xs uppercase tracking-widest text-[#5B8CFF]">
                Get In Touch
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
              Let's Build Something Amazing.
            </h2>
            <p className="text-[#A1A1AA] max-w-2xl mb-14 text-sm sm:text-base">
              Have an interesting idea, an opportunity, or just want to connect? I'm always open to meaningful conversations and exciting collaborations.
            </p>
          </RevealOnScroll>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Left Column: Contact Info Cards & Quick Actions */}
            <RevealOnScroll className="lg:col-span-5 space-y-4">
              <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-5">
                <div>
                  <div className="font-mono-code text-[11px] uppercase text-[#A1A1AA] mb-1">
                    Full Name
                  </div>
                  <div className="font-display text-lg font-semibold text-white">
                    {PORTFOLIO_CONFIG.personal.fullName}
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/[0.08]">
                  <div className="min-w-0">
                    <div className="font-mono-code text-[11px] uppercase text-[#A1A1AA] mb-1">
                      Email
                    </div>
                    <a
                      href={PORTFOLIO_CONFIG.socials.email}
                      className="text-sm text-white hover:text-[#5B8CFF] transition-colors break-all"
                    >
                      {PORTFOLIO_CONFIG.personal.email}
                    </a>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-white/[0.05] border border-white/10 text-[#A1A1AA] hover:text-white hover:border-[#5B8CFF]/50 transition-colors shrink-0 cursor-pointer"
                    title="Copy email address"
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Phone (Only shown in Contact Section) */}
                <div className="pt-4 border-t border-white/[0.08]">
                  <div className="font-mono-code text-[11px] uppercase text-[#A1A1AA] mb-1">
                    Phone
                  </div>
                  <a
                    href={PORTFOLIO_CONFIG.personal.phoneHref}
                    className="text-sm text-white hover:text-[#5B8CFF] transition-colors font-mono-code"
                  >
                    {PORTFOLIO_CONFIG.personal.phone}
                  </a>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={PORTFOLIO_CONFIG.socials.email}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-medium bg-white text-[#08090D] hover:bg-[#5B8CFF] hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Send an Email
                </a>
                <a
                  href={PORTFOLIO_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-medium glass-panel border border-white/10 text-white hover:border-[#5B8CFF]/50 transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-[#5B8CFF]" />
                  Connect on LinkedIn
                </a>
                <a
                  href={PORTFOLIO_CONFIG.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-medium glass-panel border border-white/10 text-white hover:border-[#9B6BFF]/50 transition-colors"
                >
                  <Github className="w-4 h-4 text-[#9B6BFF]" />
                  Explore GitHub
                </a>
                <a
                  href={PORTFOLIO_CONFIG.personal.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-medium glass-panel border border-white/10 text-white hover:border-emerald-400/50 transition-colors"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  Call Me
                </a>
              </div>
            </RevealOnScroll>

            {/* Right Column: Validated Contact Form */}
            <RevealOnScroll className="lg:col-span-7" delay={100}>
              <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10">
                {formSubmitted ? (
                  <div className="py-8 text-center space-y-5">
                    <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                      <Check className="w-7 h-7 text-emerald-400" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      Message Ready (Demo Mode)
                    </h3>
                    <p className="text-sm text-[#A1A1AA] max-w-md mx-auto leading-relaxed">
                      Thanks, <span className="text-white font-medium">{formData.name}</span>! This form is currently in demo mode (no backend server is configured yet). To send your composed message directly to Utkarsh, click the button below:
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                      <a
                        href={composedMailtoUrl}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-medium bg-gradient-to-r from-[#5B8CFF] to-[#9B6BFF] text-white hover:opacity-90 transition-opacity"
                      >
                        <Mail className="w-4 h-4" />
                        Open in Email Client
                      </a>
                      <button
                        onClick={() => {
                          setFormSubmitted(false);
                          setFormData({ name: '', email: '', subject: '', message: '' });
                        }}
                        className="w-full sm:w-auto px-6 py-3 rounded-xl text-sm font-medium border border-white/15 text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
                      >
                        Write Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={validateAndSubmitForm} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-mono-code text-[#A1A1AA] mb-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="Your name"
                          className={`w-full px-4 py-3 rounded-xl bg-white/[0.04] border ${
                            formErrors.name ? 'border-red-400/70' : 'border-white/10'
                          } text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-[#5B8CFF] transition-colors`}
                        />
                        {formErrors.name && (
                          <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {formErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-mono-code text-[#A1A1AA] mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="you@example.com"
                          className={`w-full px-4 py-3 rounded-xl bg-white/[0.04] border ${
                            formErrors.email ? 'border-red-400/70' : 'border-white/10'
                          } text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-[#5B8CFF] transition-colors`}
                        />
                        {formErrors.email && (
                          <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {formErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono-code text-[#A1A1AA] mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) =>
                          setFormData({ ...formData, subject: e.target.value })
                        }
                        placeholder="Collaboration / Opportunity / Hello"
                        className={`w-full px-4 py-3 rounded-xl bg-white/[0.04] border ${
                          formErrors.subject ? 'border-red-400/70' : 'border-white/10'
                        } text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-[#5B8CFF] transition-colors`}
                      />
                      {formErrors.subject && (
                        <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {formErrors.subject}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-mono-code text-[#A1A1AA] mb-2">
                        Message
                      </label>
                      <textarea
                        rows={5}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder="Tell me about your idea or opportunity..."
                        className={`w-full px-4 py-3 rounded-xl bg-white/[0.04] border ${
                          formErrors.message ? 'border-red-400/70' : 'border-white/10'
                        } text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-[#5B8CFF] transition-colors resize-none`}
                      />
                      {formErrors.message && (
                        <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {formErrors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-medium bg-gradient-to-r from-[#5B8CFF] to-[#9B6BFF] text-white hover:opacity-95 transition-opacity shadow-[0_0_24px_rgba(91,140,255,0.25)] cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 10. FOOTER                                                        */}
      {/* ================================================================= */}
      <footer className="border-t border-white/[0.08] py-12 px-5 sm:px-8 bg-[#08090D]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="font-display text-lg font-bold text-white">
              {PORTFOLIO_CONFIG.personal.fullName}
            </div>
            <p className="text-xs text-[#A1A1AA] mt-1">
              {PORTFOLIO_CONFIG.personal.tagline}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={PORTFOLIO_CONFIG.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-[#A1A1AA] hover:text-white hover:border-[#5B8CFF]/50 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_CONFIG.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-[#A1A1AA] hover:text-white hover:border-[#5B8CFF]/50 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_CONFIG.socials.email}
              className="p-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-[#A1A1AA] hover:text-white hover:border-[#5B8CFF]/50 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              onClick={() => scrollToSection('home')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs text-[#A1A1AA] hover:text-white hover:border-[#5B8CFF]/50 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              Back to top
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-white/[0.06] text-center text-xs text-[#A1A1AA]">
          © {currentYear} {PORTFOLIO_CONFIG.personal.fullName}. All rights reserved.
        </div>
      </footer>

      {/* Floating Back-to-Top Button */}
      {showBackToTop && (
        <button
          onClick={() => scrollToSection('home')}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#111318]/90 backdrop-blur-md border border-white/15 text-white shadow-lg hover:border-[#5B8CFF] hover:text-[#5B8CFF] transition-all cursor-pointer"
          aria-label="Back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}