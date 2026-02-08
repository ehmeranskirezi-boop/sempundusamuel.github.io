
import { 
  Terminal, Cpu, Code, BookOpen, User, Mail, Github, Layers, 
  GraduationCap, Target, Brain, Clock, Users, Lightbulb 
} from 'lucide-react';
import { Project, Skill, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#resume' },
  { label: 'AI Assistant', href: '#ai-chat' },
  { label: 'Contact', href: '#contact' },
];

export const SKILLS: Skill[] = [
  { name: 'Computer Systems & Architecture', level: 90, category: 'core' },
  { name: 'Java Programming', level: 85, category: 'language' },
  { name: 'C++ Programming', level: 80, category: 'language' },
  { name: 'Web Development (HTML/CSS)', level: 95, category: 'language' },
  { name: 'ICT Technologies', level: 85, category: 'core' },
  { name: 'Basic Software Development', level: 85, category: 'core' },
];

export const SOFT_SKILLS = [
  { name: 'Problem Solving', icon: Brain },
  { name: 'Logical Thinking', icon: Lightbulb },
  { name: 'Teamwork', icon: Users },
  { name: 'Willingness to Learn', icon: BookOpen },
  { name: 'Time Management', icon: Clock },
];

export const PROJECTS: Project[] = [
  {
    title: 'System Fundamentals Project',
    description: 'Applied computer architecture concepts to gain a deep understanding of hardware components and system operations.',
    tags: ['Architecture', 'Hardware', 'Systems'],
    icon: 'Cpu',
  },
  {
    title: 'Java Console Applications',
    description: 'Developed various programs utilizing complex conditions, loops, and data structures to solve logic problems.',
    tags: ['Java', 'OOP', 'Logic'],
    icon: 'Terminal',
  },
  {
    title: 'C++ Practice Programs',
    description: 'Implementation of software focusing on arrays, pointers, and manual memory management principles.',
    tags: ['C++', 'Memory', 'Pointers'],
    icon: 'Layers',
  },
];

export const EDUCATION = [
  {
    degree: 'Computer Systems and Architecture',
    institution: 'Information and Communication Technology (ICT)',
    description: 'Academic studies focusing on the integration of hardware systems and software foundations.',
    period: 'Current Student'
  }
];

export const CAREER_OBJECTIVE = "Motivated IT developer and Computer Systems & Architecture student with a strong interest in software development and ICT technologies. Seeking opportunities to apply technical knowledge, improve practical skills, and grow into a professional IT specialist.";

export const ICONS = {
  Terminal,
  Cpu,
  Layers,
  Code,
  BookOpen,
  User,
  Mail,
  Github,
  GraduationCap,
  Target
};
