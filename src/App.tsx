import React, { useEffect, useMemo, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { Toaster, toast } from 'react-hot-toast';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Eye,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Send,
  Store,
  Sun,
  Users,
  X,
} from 'lucide-react';

// ============================
// Brand SVG Icons
// ============================

const GithubIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 4l11.733 16h4.267l-11.733-16z" />
    <path d="M4 20l6.768-6.768m2.46-2.46L20 4" />
  </svg>
);

const FacebookIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const ThreadsIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 12a7 7 0 1 0-2.6 5.45" />
    <path d="M15.5 11.5c0-2.5-1.5-4-3.5-4-2.2 0-3.8 1.7-3.8 4.2 0 2.6 1.7 4.3 4.1 4.3 2 0 3.4-.9 4-2.4" />
    <path d="M15.5 11.5c0 2.5 1.2 3.8 2.5 3.8 1 0 1.8-.9 1.8-2.8" />
  </svg>
);

const WhatsAppIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

// ============================
// Data (synced strictly with resume.pdf)
// ============================

const EMAIL = 'mdjisanahamedabdullah@gmail.com';
const PHONE_DISPLAY = '+880 1742-043500';
const PHONE_RAW = '+8801742043500';
const LOCATION = '31/3 Jahidur Rahman Shorok, 9100 Khulna, Bangladesh';

interface Project {
  id: number;
  code: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  highlights: string[];
  tags: string[];
  status: 'Completed';
  year: string;
  team: string;
  githubUrl: string;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    code: '01',
    title: 'Smart Prepaid Electricity Meter Information System (SPEMIS)',
    shortTitle: 'SPEMIS',
    summary:
      'Desktop system for managing prepaid electricity meters, user authentication, bill calculation, and voucher-based recharge operations using Java and local MySQL.',
    description:
      'Built as a team-of-2 course project using Java Swing and local MySQL. Designed the relational schema, login flow, slab-based billing and recharge modules, and a clean desktop interface for both admin and customer workflows.',
    highlights: [
      'Normalized MySQL schema covering users, meters, tariffs, readings, bills, and recharges',
      'Role-based login flow with JDBC connectivity and prepared statements',
      'Automated bill calculation and prepaid recharge balance updates',
      'Clean Java Swing desktop interface built collaboratively in a team of 2',
    ],
    tags: ['Java', 'MySQL', 'Swing', 'JDBC', 'Database Design'],
    status: 'Completed',
    year: 'Fall 2026',
    team: 'Course project · Team of 2',
    githubUrl: 'https://github.com/mdjisanahamedabdullah/spemis',
  },
  {
    id: 2,
    code: '02',
    title: 'Blood Donation Management System',
    shortTitle: 'BDMS',
    summary:
      'Completed desktop application for managing blood donors, blood group search, authentication, and donation records using Java and local MySQL.',
    description:
      'Built as a team-of-2 course project to streamline donor tracking and blood group lookup. Implemented the normalized MySQL database, secure login, searchable donor directory, inventory tracking, and an intuitive Java Swing interface.',
    highlights: [
      'Structured MySQL database for donors, blood inventory, donation records, and requests',
      'Fast donor list filtering and search by blood group and availability',
      'Secure login and role-aware management screens',
      'Completed end-to-end Java Swing interface in a team of 2',
    ],
    tags: ['Java', 'MySQL', 'Swing', 'JDBC', 'Search & Filtering'],
    status: 'Completed',
    year: 'Fall 2026',
    team: 'Course project · Team of 2',
    githubUrl: 'https://github.com/mdjisanahamedabdullah/bdms',
  },
];

type ExpCategory = 'All' | 'Work' | 'Leadership' | 'Teaching';

interface ExperienceItem {
  id: number;
  category: Exclude<ExpCategory, 'All'>;
  role: string;
  org: string;
  period: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  points: string[];
}

const EXPERIENCE: ExperienceItem[] = [
  {
    id: 1,
    category: 'Work',
    role: 'IT Support (Part-time)',
    org: 'Bangladesh Institute of Building Design & Engineering (BIBDE)',
    period: 'Jul 2026 – Present',
    icon: Briefcase,
    points: [
      'Installed required software on client computers and guided clients by phone and online.',
      'Fixed software installation issues whenever clients needed assistance.',
      'Prepared clear software installation guides for course students.',
    ],
  },
  {
    id: 2,
    category: 'Leadership',
    role: 'Executive Member',
    org: 'Comptron, Computer Club · North Western University',
    period: '2025 – Mid 2026',
    icon: Award,
    points: [
      'Joined as a general member in 2025 and served on the executive board until the board changed in mid 2026.',
      'Promoted CSE Fest 2025 (10–11 Nov 2025) across Facebook, Messenger, WhatsApp groups, and direct sharing.',
      'Decorated the stage and coordinated volunteers for 80+ participants from university and local schools and colleges.',
      'Received a special award for top contribution to social media marketing for CSE Fest 2025.',
    ],
  },
  {
    id: 3,
    category: 'Leadership',
    role: 'Class Representative',
    org: 'Spring 2025 Batch, Section A · North Western University',
    period: 'Spring 2026 – Present',
    icon: Users,
    points: [
      'Represented about 30 students in discussions with faculty.',
      'Shared class notices and routines in Messenger and WhatsApp groups of 30+ members.',
      'Resolved exam date clashes by collecting student opinions and proposing options to faculty.',
    ],
  },
  {
    id: 4,
    category: 'Teaching',
    role: 'Private Tutor (Self-employed)',
    org: 'Khulna, Bangladesh',
    period: 'Spring 2025 – Present',
    icon: BookOpen,
    points: [
      'Taught Science, English, Biology, and ICT to 5 students (Class 9–10), 3–4 days a week, individually and in small groups.',
      'All 5 students achieved GPA 5.00 in SSC and annual exams.',
    ],
  },
  {
    id: 5,
    category: 'Teaching',
    role: 'Invigilator',
    org: 'Math Olympiad',
    period: '2025',
    icon: CheckCircle2,
    points: [
      'Supervised the exam hall, distributed and collected question papers and scripts, and assisted with checking scripts.',
    ],
  },
  {
    id: 6,
    category: 'Work',
    role: 'Shop Assistant (Part-time, Family Business)',
    org: 'Inam Motors (motor parts, lubricants, car filters)',
    period: '2020 – 2021',
    icon: Store,
    points: [
      'Sold motor parts, lubricants, and car filters directly to customers.',
      'Maintained sales accounts and credit records.',
      'Checked inventory stock levels and placed restock orders.',
    ],
  },
];

type SkillCategory = 'All' | 'Programming' | 'Database & Web' | 'IT & Support' | 'Languages';

interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  level: string;
  strength: number; // 0-100
  note: string;
}

const SKILLS: SkillItem[] = [
  {
    name: 'Java',
    category: 'Programming',
    level: 'Strong',
    strength: 85,
    note: 'Used to build both SPEMIS and the Blood Donation Management System with Swing and JDBC.',
  },
  {
    name: 'C',
    category: 'Programming',
    level: 'Solid',
    strength: 78,
    note: 'Core coursework foundation in structured programming, pointers, and problem solving.',
  },
  {
    name: 'C++',
    category: 'Programming',
    level: 'Solid',
    strength: 76,
    note: 'Used for data structures, algorithms, and competitive programming practice.',
  },
  {
    name: 'MySQL',
    category: 'Database & Web',
    level: 'Strong',
    strength: 86,
    note: 'Normalized relational schema design, queries, joins, and local JDBC integration.',
  },
  {
    name: 'HTML',
    category: 'Database & Web',
    level: 'Familiar',
    strength: 68,
    note: 'Semantic markup and foundational web structure.',
  },
  {
    name: 'Database Design',
    category: 'Database & Web',
    level: 'Strong',
    strength: 82,
    note: 'ER modeling, normalization, foreign keys, and clean table relationships.',
  },
  {
    name: 'Software Installation & Support',
    category: 'IT & Support',
    level: 'Hands-on',
    strength: 92,
    note: 'Daily part-time work at BIBDE installing software and troubleshooting remotely & in person.',
  },
  {
    name: 'Technical Documentation',
    category: 'IT & Support',
    level: 'Hands-on',
    strength: 80,
    note: 'Writes step-by-step installation guides used by BIBDE course students.',
  },
  {
    name: 'Bangla',
    category: 'Languages',
    level: 'Native',
    strength: 100,
    note: 'Native speaker and writer.',
  },
  {
    name: 'English',
    category: 'Languages',
    level: 'Professional',
    strength: 86,
    note: 'Comfortable with technical documentation, coursework, and client communication.',
  },
];

const EDUCATION = [
  {
    period: 'Spring 2025 – 2029 (Expected)',
    degree: 'BSc in Computer Science and Engineering',
    school: 'North Western University, Khulna',
    badge: 'Undergraduate',
  },
  {
    period: '2022',
    degree: 'Higher Secondary Certificate (HSC)',
    school: 'Science Group',
    badge: 'GPA 4.54',
  },
  {
    period: '2020',
    degree: 'Secondary School Certificate (SSC)',
    school: 'Science Group',
    badge: 'GPA 5.00',
  },
];

const ACHIEVEMENTS = [
  {
    title: 'Top Contribution to Social Media Marketing',
    event: 'CSE Fest 2025 · Special Award',
    detail: 'Recognized for driving promotion across Facebook, Messenger, and WhatsApp for an 80+ participant fest.',
  },
  {
    title: 'Programming Contest Participant',
    event: 'CSE Fest 2025 · Nov 2025',
    detail: 'Competed in the university programming contest as part of a 4-member team.',
  },
];

const SOCIAL_LINKS = [
  { href: 'https://github.com/mdjisanahamedabdullah', label: 'GitHub', Icon: GithubIcon },
  { href: 'https://linkedin.com/in/md-jisan-ahamed-abdullah7b2501379', label: 'LinkedIn', Icon: LinkedinIcon },
  { href: 'https://x.com/mdjisanahamed01', label: 'X / Twitter', Icon: TwitterIcon },
  { href: 'https://www.facebook.com/mdjisanahamed.abdullah', label: 'Facebook', Icon: FacebookIcon },
  { href: 'https://www.instagram.com/mdjisanahamed.abdullah/', label: 'Instagram', Icon: InstagramIcon },
  { href: 'https://www.threads.com/@mdjisanahamed.abdullah', label: 'Threads', Icon: ThreadsIcon },
  { href: 'https://wa.me/8801742043500', label: 'WhatsApp', Icon: WhatsAppIcon },
  { href: `mailto:${EMAIL}`, label: 'Email', Icon: Mail },
  { href: `tel:${PHONE_RAW}`, label: 'Phone', Icon: Phone },
];

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

// ============================
// Helper Components
// ============================

function SectionHeader({
  eyebrow,
  title,
  accentWord,
  description,
}: {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description?: string;
}) {
  return (
    <motion.div
      className="max-w-2xl mb-12"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <p className="font-mono-meta text-xs uppercase tracking-[0.16em] text-[var(--accent)] mb-3">
        {eyebrow}
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] leading-[1.15]">
        {title}{' '}
        {accentWord && (
          <span className="font-serif-display italic font-normal text-[1.15em] text-[var(--accent)]">
            {accentWord}
          </span>
        )}
      </h2>
      {description && (
        <p className="mt-3 text-base text-[var(--ink-secondary)] leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}

function StatusBadge({ label }: { label: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono-meta text-[11px] font-medium"
      style={{
        backgroundColor: 'var(--success-soft)',
        color: 'var(--success)',
      }}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}

function ThemeToggle({ isDark, onToggle }: { isDark: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="p-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
    >
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}

// ============================
// Modals
// ============================

function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8 shadow-2xl"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                  <StatusBadge label={project.status} />
                  <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
                    {project.year}
                  </span>
                  <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
                    · {project.team}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="text-xl sm:text-2xl font-bold text-[var(--ink)] leading-snug"
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors shrink-0 cursor-pointer"
                aria-label="Close project details"
              >
                <X size={18} />
              </button>
            </div>

            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed mb-6">
              {project.description}
            </p>

            <div className="mb-6">
              <h4 className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-3">
                What Was Built
              </h4>
              <ul className="space-y-2.5">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-7">
              <h4 className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-3">
                Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] font-mono-meta text-xs text-[var(--ink-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-[var(--border)]">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <GithubIcon size={16} /> View Source on GitHub
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg border border-[var(--border)] text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ResumeModal({
  isOpen,
  onClose,
  onDownload,
}: {
  isOpen: boolean;
  onClose: () => void;
  onDownload: () => void;
}) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
        >
          <motion.div
            className="w-full max-w-4xl h-[88vh] flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] overflow-hidden shadow-2xl"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[var(--border)]">
              <div className="flex items-center gap-2.5">
                <span className="font-semibold text-sm text-[var(--ink)]">
                  Md_Jisan_Ahamed_Resume.pdf
                </span>
                <span className="hidden sm:inline font-mono-meta text-[11px] text-[var(--ink-muted)]">
                  2 pages
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onDownload}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent)] text-white text-xs font-medium hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
                >
                  <Download size={14} /> Download
                </button>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <ExternalLink size={14} /> Open
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-lg border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                  aria-label="Close resume preview"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-[var(--bg-subtle)]">
              <iframe
                src="/resume.pdf#navpanes=0"
                title="Md. Jisan Ahamed Resume PDF"
                className="w-full h-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ============================
// Contact Form (honest mailto handoff so messages actually send!)
// ============================

function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const next: Record<string, string> = {};
    if (!formData.name.trim()) next.name = 'Please enter your name.';
    if (!formData.email.trim()) next.email = 'Please enter your email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) next.message = 'Please write a short message.';
    else if (formData.message.trim().length < 10) {
      next.message = 'Message should be at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio inquiry from ${formData.name.trim()}`
    );
    const body = encodeURIComponent(
      `${formData.message.trim()}\n\n—\nFrom: ${formData.name.trim()}\nEmail: ${formData.email.trim()}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    toast.success('Opening your email client with the message prefilled.');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setErrors({});
  };

  const inputBase =
    'w-full px-3.5 py-2.5 rounded-lg border bg-[var(--bg)] text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors';

  return (
    <form onSubmit={handleSubmit} className="surface-card rounded-2xl p-6 sm:p-8 space-y-5" noValidate>
      <div>
        <h3 className="text-lg font-semibold text-[var(--ink)]">Write a message</h3>
        <p className="text-sm text-[var(--ink-muted)] mt-1">
          Opens your email app prefilled so your message goes straight to my inbox.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cf-name" className="block font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)] mb-1.5">
            Name
          </label>
          <input
            id="cf-name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Your name"
            className={`${inputBase} ${errors.name ? 'border-red-500' : 'border-[var(--border)]'}`}
          />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="cf-email" className="block font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)] mb-1.5">
            Email
          </label>
          <input
            id="cf-email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="you@example.com"
            className={`${inputBase} ${errors.email ? 'border-red-500' : 'border-[var(--border)]'}`}
          />
          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="cf-subject" className="block font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)] mb-1.5">
          Subject <span className="normal-case opacity-70">(optional)</span>
        </label>
        <input
          id="cf-subject"
          type="text"
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          placeholder="Software / IT Internship Opportunity"
          className={`${inputBase} border-[var(--border)]`}
        />
      </div>

      <div>
        <label htmlFor="cf-message" className="block font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)] mb-1.5">
          Message
        </label>
        <textarea
          id="cf-message"
          rows={5}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Tell me about the role, project, or question..."
          className={`${inputBase} resize-none ${errors.message ? 'border-red-500' : 'border-[var(--border)]'}`}
        />
        {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
      >
        <Send size={15} /> Compose Email
      </button>
    </form>
  );
}

// ============================
// Main App
// ============================

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [scrolled, setScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [expFilter, setExpFilter] = useState<ExpCategory>('All');
  const [skillFilter, setSkillFilter] = useState<SkillCategory>('All');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  // Sync theme class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  // Scroll spy & navbar state
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const pos = window.scrollY + 180;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && pos >= el.offsetTop) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  const filteredExperience = useMemo(
    () => (expFilter === 'All' ? EXPERIENCE : EXPERIENCE.filter((item) => item.category === expFilter)),
    [expFilter]
  );

  const filteredSkills = useMemo(
    () => (skillFilter === 'All' ? SKILLS : SKILLS.filter((s) => s.category === skillFilter)),
    [skillFilter]
  );

  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Md_Jisan_Ahamed_Resume.pdf';
    link.click();
    toast.success('Downloading resume PDF…');
  };

  const copyValue = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      toast.success(field === 'email' ? 'Email copied to clipboard.' : 'Phone number copied.');
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      toast.error('Could not copy automatically.');
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] relative overflow-x-clip">
      {/* Subtle top-only architectural grid */}
      <div className="bg-grid-subtle pointer-events-none fixed inset-x-0 top-0 h-[520px] opacity-60 -z-0" />

      {/* Header */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
          scrolled ? 'border-b border-[var(--border)] backdrop-blur-md' : 'border-b border-transparent'
        }`}
        style={{ backgroundColor: scrolled ? 'var(--nav-bg)' : 'transparent' }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 group shrink-0">
            <span className="h-8 px-2 rounded-lg bg-[var(--ink)] text-[var(--bg)] font-mono-meta text-xs font-semibold flex items-center justify-center group-hover:bg-[var(--accent)] group-hover:text-white transition-colors">
              MJA
            </span>
            <span className="font-semibold text-sm sm:text-[15px] tracking-tight text-[var(--ink)]">
              Md. Jisan Ahamed
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`text-sm font-medium transition-colors relative py-1 ${
                    active ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-[var(--accent)]"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <ThemeToggle isDark={isDark} onToggle={() => setIsDark((d) => !d)} />
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-sm font-medium text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              <Eye size={15} /> Resume
            </button>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle isDark={isDark} onToggle={() => setIsDark((d) => !d)} />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="p-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--ink)] cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Scroll progress line */}
        <motion.div
          className="h-[2px] origin-left bg-[var(--accent)]"
          style={{ scaleX }}
        />

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="md:hidden border-b border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-4 space-y-1 shadow-lg"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <div className="grid grid-cols-2 gap-2 pt-3 mt-2 border-t border-[var(--border)]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setResumeOpen(true);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-[var(--border)] text-sm font-medium text-[var(--ink)] cursor-pointer"
                >
                  <Eye size={15} /> View PDF
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    downloadResume();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-sm font-medium cursor-pointer"
                >
                  <Download size={15} /> Download
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="top" className="relative z-10">
        {/* Hero */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-28 sm:pt-36 pb-20 sm:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-2xl sm:rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] font-mono-meta text-xs text-[var(--ink-secondary)] leading-snug"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                <span>Open to Software &amp; IT (Part-time / Full-time) · Onsite in Khulna &amp; Remote Worldwide</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08] text-[var(--ink)]"
              >
                Md. Jisan Ahamed — building{' '}
                <span className="font-serif-display italic font-normal text-[var(--accent)] text-[1.12em]">
                  reliable
                </span>{' '}
                websites &amp; software systems.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="text-base sm:text-lg text-[var(--ink-secondary)] max-w-xl leading-relaxed"
              >
                CSE undergraduate at North Western University with two completed team projects in Java
                and MySQL, an executive board role in Comptron, and hands-on experience in IT support
                and tutoring.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18 }}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  View Projects <ArrowUpRight size={16} />
                </a>
                <button
                  type="button"
                  onClick={downloadResume}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-sm font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  <Download size={16} /> Download CV
                </button>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  <Eye size={16} /> Preview
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.26 }}
                className="flex flex-wrap items-center gap-1.5 pt-3"
              >
                {SOCIAL_LINKS.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    aria-label={label}
                    title={label}
                    className="p-2.5 rounded-lg border border-transparent text-[var(--ink-muted)] hover:text-[var(--accent)] hover:border-[var(--border)] hover:bg-[var(--bg-elevated)] transition-colors"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </motion.div>
            </div>

            {/* Portrait Column */}
            <motion.div
              className="lg:col-span-5 flex flex-col items-center lg:items-end"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
            >
              <div className="w-full max-w-sm">
                <div className="relative rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-2.5 shadow-sm">
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-[var(--bg-subtle)]">
                    <img
                      src="/headshot.jpg"
                      alt="Md. Jisan Ahamed"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="mt-3 px-2 pb-1 flex items-center justify-between text-xs">
                    <span className="font-mono-meta text-[var(--ink-secondary)]">
                      NWU · BSc in CSE
                    </span>
                    <span className="font-mono-meta text-[var(--ink-muted)]">
                      2025 – 2029
                    </span>
                  </div>
                </div>

                {/* Compact factual metrics */}
                <div className="grid grid-cols-3 gap-2.5 mt-3">
                  {[
                    { value: '2', label: 'Completed projects' },
                    { value: '80+', label: 'Fest participants' },
                    { value: '5/5', label: 'Students GPA 5.00' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="surface-card rounded-xl px-3 py-3 text-center"
                    >
                      <div className="text-lg font-bold text-[var(--ink)]">{stat.value}</div>
                      <div className="text-[11px] text-[var(--ink-muted)] leading-tight mt-0.5">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="h-px bg-[var(--border)]" />
        </div>

        {/* About */}
        <section id="about" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="01 / About"
                title="Practical code, real"
                accentWord="responsibility."
              />
            </div>
            <motion.div
              className="lg:col-span-7 space-y-6"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
            >
              <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed">
                I study Computer Science and Engineering at North Western University in Khulna. Most of
                my software work so far centers on desktop applications built with Java and local MySQL
                — designing normalized tables, login flows, search, and billing logic that actually work
                end to end.
              </p>
              <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
                Outside coursework, I work part-time in IT support at BIBDE installing software and
                writing guides for students, represent my class section in talks with faculty, and tutor
                five Class 9–10 students each week. Earlier, I served on the executive board of the
                Comptron Computer Club and helped run CSE Fest 2025.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  { Icon: Code2, label: 'Core Languages', value: 'C, C++, Java' },
                  { Icon: Database, label: 'Database & Web', value: 'MySQL, HTML' },
                  { Icon: Cpu, label: 'Current Role', value: 'IT Support (Part-time) · BIBDE' },
                  { Icon: Languages, label: 'Languages', value: 'Bangla (Native) · English (Pro)' },
                ].map(({ Icon, label, value }) => (
                  <div
                    key={label}
                    className="surface-card rounded-xl p-4 flex items-start gap-3.5"
                  >
                    <div
                      className="p-2 rounded-lg shrink-0"
                      style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      <Icon size={17} />
                    </div>
                    <div>
                      <div className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                        {label}
                      </div>
                      <div className="text-sm font-medium text-[var(--ink)] mt-0.5">{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="h-px bg-[var(--border)]" />
        </div>

        {/* Projects */}
        <section id="projects" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <SectionHeader
              eyebrow="02 / Projects"
              title="Selected"
              accentWord="projects."
              description="Course projects built in Java and MySQL. Select any card to view details and source code."
            />
            <a
              href="https://github.com/mdjisanahamedabdullah"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors shrink-0 mb-12"
            >
              <GithubIcon size={16} /> GitHub profile <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.map((project, idx) => (
              <motion.article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${project.title}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="surface-card surface-card-interactive rounded-2xl p-6 sm:p-8 flex flex-col cursor-pointer group text-left"
              >
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
                      {project.code}
                    </span>
                    <StatusBadge label={project.status} />
                  </div>
                  <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
                    {project.year}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[var(--ink)] leading-snug group-hover:text-[var(--accent)] transition-colors mb-3">
                  {project.title}
                </h3>

                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed flex-1 mb-6">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] font-mono-meta text-[11px] text-[var(--ink-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-medium">
                  <span className="text-[var(--ink-muted)]">{project.team}</span>
                  <span className="inline-flex items-center gap-1 text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                    Inspect project <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="h-px bg-[var(--border)]" />
        </div>

        {/* Experience */}
        <section id="experience" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeader
              eyebrow="03 / Experience & Activities"
              title="Roles &"
              accentWord="community."
              description="Part-time work, student leadership, tutoring, and event coordination."
            />
            <div className="flex flex-wrap gap-1.5 mb-12" role="tablist" aria-label="Filter experience">
              {(['All', 'Work', 'Leadership', 'Teaching'] as ExpCategory[]).map((cat) => {
                const active = expFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setExpFilter(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--ink)] text-[var(--bg)]'
                        : 'border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {filteredExperience.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="surface-card rounded-2xl p-5 sm:p-7"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                      >
                        <Icon size={20} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                          <h3 className="text-lg font-semibold text-[var(--ink)]">{item.role}</h3>
                          <span className="font-mono-meta text-xs text-[var(--ink-muted)] shrink-0">
                            {item.period}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-[var(--accent)] mb-3">{item.org}</p>
                        <ul className="space-y-1.5">
                          {item.points.map((point, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)] leading-relaxed"
                            >
                              <span className="mt-2 w-1 h-1 rounded-full bg-[var(--ink-muted)] shrink-0" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="h-px bg-[var(--border)]" />
        </div>

        {/* Skills */}
        <section id="skills" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeader
              eyebrow="04 / Skills"
              title="Tools &"
              accentWord="capabilities."
              description="Filter by area to inspect how each skill is used in coursework and day-to-day work."
            />
            <div className="flex flex-wrap gap-1.5 mb-12" role="tablist" aria-label="Filter skills">
              {(['All', 'Programming', 'Database & Web', 'IT & Support', 'Languages'] as SkillCategory[]).map(
                (cat) => {
                  const active = skillFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSkillFilter(cat)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[var(--ink)] text-[var(--bg)]'
                          : 'border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill) => (
                <motion.div
                  layout
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                  className="surface-card rounded-2xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="font-semibold text-[var(--ink)]">{skill.name}</h3>
                      <span className="font-mono-meta text-[11px] text-[var(--accent)]">
                        {skill.level}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed mb-4">
                      {skill.note}
                    </p>
                  </div>
                  <div>
                    <div className="h-1.5 w-full rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-[var(--accent)]"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.strength}%` }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="h-px bg-[var(--border)]" />
        </div>

        {/* Education & Achievements */}
        <section id="education" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <SectionHeader
            eyebrow="05 / Education & Achievements"
            title="Academic background &"
            accentWord="honors."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="surface-card rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      className="p-2 rounded-lg"
                      style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      <GraduationCap size={18} />
                    </div>
                    <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
                      {edu.period}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[var(--ink)] leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)] mt-1.5">{edu.school}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-[var(--border)]">
                  <span className="font-mono-meta text-xs text-[var(--accent)] font-medium">
                    {edu.badge}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ACHIEVEMENTS.map((ach, idx) => (
              <motion.div
                key={ach.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="surface-card rounded-2xl p-6 flex items-start gap-4"
              >
                <div
                  className="p-2.5 rounded-lg shrink-0"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <Award size={19} />
                </div>
                <div>
                  <p className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--accent)] mb-1">
                    {ach.event}
                  </p>
                  <h3 className="font-semibold text-[var(--ink)] text-base">{ach.title}</h3>
                  <p className="text-sm text-[var(--ink-secondary)] mt-1.5 leading-relaxed">
                    {ach.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="h-px bg-[var(--border)]" />
        </div>

        {/* Contact */}
        <section id="contact" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <SectionHeader
            eyebrow="06 / Contact"
            title="Let's get in"
            accentWord="touch."
            description="Open to part-time and full-time software or IT opportunities — onsite in Khulna, BD or remote worldwide. Reach out anytime."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="surface-card rounded-2xl p-5 flex items-center justify-between gap-3">
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-3.5 min-w-0 group">
                  <div
                    className="p-2.5 rounded-lg shrink-0"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    <Mail size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                      Email
                    </div>
                    <div className="text-sm font-medium text-[var(--ink)] truncate group-hover:text-[var(--accent)] transition-colors">
                      {EMAIL}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue(EMAIL, 'email')}
                  className="p-2 rounded-lg border border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors shrink-0 cursor-pointer"
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} />}
                </button>
              </div>

              <div className="surface-card rounded-2xl p-5 flex items-center justify-between gap-3">
                <a href={`tel:${PHONE_RAW}`} className="flex items-center gap-3.5 min-w-0 group">
                  <div
                    className="p-2.5 rounded-lg shrink-0"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    <Phone size={18} />
                  </div>
                  <div>
                    <div className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                      Phone / WhatsApp
                    </div>
                    <div className="text-sm font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                      {PHONE_DISPLAY}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue(PHONE_RAW, 'phone')}
                  className="p-2 rounded-lg border border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors shrink-0 cursor-pointer"
                  aria-label="Copy phone number"
                >
                  {copiedField === 'phone' ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} />}
                </button>
              </div>

              <div className="surface-card rounded-2xl p-5 flex items-start gap-3.5">
                <div
                  className="p-2.5 rounded-lg shrink-0"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                    Location
                  </div>
                  <div className="text-sm font-medium text-[var(--ink)] leading-snug">
                    {LOCATION}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] py-10 mt-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--ink-muted)]">
            © {new Date().getFullYear()} Md. Jisan Ahamed · Built with React, Vite &amp; Tailwind CSS.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-1">
            {SOCIAL_LINKS.slice(0, 7).map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                title={label}
                className="p-2 rounded-lg text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Modals */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onDownload={downloadResume}
      />

      {/* Toast notifications */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3500,
          style: {
            background: 'var(--bg-elevated)',
            color: 'var(--ink)',
            border: '1px solid var(--border-strong)',
            borderRadius: '10px',
            fontSize: '13px',
          },
        }}
      />
    </div>
  );
}
