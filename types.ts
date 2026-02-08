
export interface Project {
  title: string;
  description: string;
  tags: string[];
  icon: 'Cpu' | 'Terminal' | 'Layers';
}

export interface Skill {
  name: string;
  level: number;
  category: 'core' | 'language' | 'soft';
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
