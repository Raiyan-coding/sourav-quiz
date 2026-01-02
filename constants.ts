import { Chapter, Subject } from './types';

export const SUBJECTS: Subject[] = [
  { 
    id: 'ph', 
    code: 'Ph', 
    name: 'Physics', 
    icon: 'atom', 
    color: 'indigo',
    // Abstract Digital/Quantum particles
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2070&auto=format&fit=crop' 
  },
  { 
    id: 'ch', 
    code: 'Ch', 
    name: 'Chemistry', 
    icon: 'flask', 
    color: 'emerald',
    // Abstract Fluid/Organic structure
    image: 'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=2070&auto=format&fit=crop'
  },
];

export const PHYSICS_CHAPTERS: Chapter[] = [
  {
    id: 1,
    title: "Chapter 1",
    url: "https://qztestbd.com/live_exam/KkVe2r2"
  },
  {
    id: 2,
    title: "Chapter 2",
    url: "https://qztestbd.com/live_exam/xkdJq3o"
  }
];

export const CHEMISTRY_CHAPTERS: Chapter[] = [
  {
    id: 1,
    title: "Chapter 1",
    url: "https://qztestbd.com/live_exam/M3p0n3Y"
  },
  {
    id: 2,
    title: "Chapter 2",
    url: "https://qztestbd.com/live_exam/qrK7RrQ"
  }
];