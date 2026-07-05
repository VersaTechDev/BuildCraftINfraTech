'use client';

import { useState, useEffect } from 'react';
import { MapPin, Image as ImageIcon, Video, Building, RefreshCw, Hammer } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProjectItem {
  _id?: string;
  title: string;
  description: string;
  category: 'ongoing' | 'completed' | '3d_design';
  location: string;
  images: string[];
  videoUrl?: string;
  featured?: boolean;
}

const FALLBACK_PROJECTS: ProjectItem[] = [
  {
    title: 'Modern 3BHK Residential Villa',
    description: 'A premium 3-bedroom duplex residential house featuring modern elevation designs, modular kitchen, and smart automation in Patna.',
    category: 'completed',
    location: 'Danapur, Patna, Bihar',
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80'],
  },
  {
    title: 'Commercial Complex & Retail Arcade',
    description: 'Structural development and finishing work for a multi-story commercial market complex with basement parking.',
    category: 'ongoing',
    location: 'Kankarbagh, Patna, Bihar',
    images: ['https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80'],
  },
  {
    title: 'Ultra-Modern Duplex 3D Rendering',
    description: '3D architectural front elevation model showing glass facades, wooden accents, and ambient outdoor landscape layout.',
    category: '3d_design',
    location: 'Gaya, Bihar',
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'],
  },
  {
    title: 'Premium Apartment Complex Finishing',
    description: 'Interior design, electrical work, plumbing, and wall finishing for a luxury residential apartment society.',
    category: 'completed',
    location: 'Muzaffarpur, Bihar',
    images: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'],
  }
];

export default function ProjectsPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [filter, setFilter] = useState<'all' | 'ongoing' | 'completed' | '3d_design'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const response = await fetch('/api/projects');
        const json = await response.json();
        if (json.success && json.data && json.data.length > 0) {
          setProjects(json.data);
        } else {
          setProjects(FALLBACK_PROJECTS);
        }
      } catch (err) {
        console.error('Error fetching projects:', err);
        setProjects(FALLBACK_PROJECTS);
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, []);

  const filteredProjects = projects.filter(
    (p) => filter === 'all' || p.category === filter
  );

  const categories = [
    { value: 'all', label: 'All Projects' },
    { value: 'completed', label: 'Completed Works' },
    { value: 'ongoing', label: 'Ongoing Sites' },
    { value: '3d_design', label: '3D Models & Designs' }
  ];

  return (
    <div className="flex flex-col w-full py-16 px-4 sm:px-6 lg:px-8 bg-zinc-950">
      <div className="mx-auto max-w-6xl">
        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Our Portfolio & <span className="text-amber-500">Project Showcase</span>
          </h1>
          <p className="mt-4 text-base text-gray-400 max-w-2xl mx-auto">
            Take a look at our completed construction projects, active construction sites, and architectural 3D designs that we have engineered across Bihar.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-12 border-b border-zinc-800 pb-6">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setFilter(cat.value as any)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
                filter === cat.value
                  ? 'bg-amber-500 text-black shadow-md shadow-amber-500/10'
                  : 'bg-zinc-900 text-gray-400 hover:bg-zinc-850 hover:text-white border border-zinc-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse space-y-4 rounded-2xl border border-zinc-900 p-4 bg-zinc-900/10">
                <div className="aspect-video w-full rounded-xl bg-zinc-900" />
                <div className="h-6 w-2/3 rounded bg-zinc-900" />
                <div className="h-4 w-full rounded bg-zinc-900" />
                <div className="h-4 w-1/2 rounded bg-zinc-900" />
              </div>
            ))}
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((proj, idx) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={proj._id || idx}
                  className="group flex flex-col rounded-2xl border border-zinc-900 bg-zinc-900/30 overflow-hidden hover:border-zinc-800/80 transition-all duration-300"
                >
                  {/* Image Container */}
                  <div className="relative aspect-video w-full overflow-hidden bg-zinc-950">
                    <img
                      src={proj.images[0] || 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80'}
                      alt={proj.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    
                    {/* Floating Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold uppercase tracking-wider ${
                        proj.category === 'completed'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : proj.category === 'ongoing'
                          ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                          : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                      }`}>
                        {proj.category === 'completed' && <Building className="mr-1 h-3.5 w-3.5" />}
                        {proj.category === 'ongoing' && <RefreshCw className="mr-1 h-3.5 w-3.5 animate-spin" />}
                        {proj.category === '3d_design' && <Hammer className="mr-1 h-3.5 w-3.5" />}
                        {proj.category.replace('_', ' ')}
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-xs text-amber-500 font-semibold tracking-wide uppercase">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{proj.location}</span>
                      </div>
                      <h3 className="text-lg font-bold text-white group-hover:text-amber-500 transition-colors">
                        {proj.title}
                      </h3>
                      <p className="text-sm text-gray-400 leading-relaxed">
                        {proj.description}
                      </p>
                    </div>

                    {proj.videoUrl && (
                      <div className="pt-2">
                        <a
                          href={proj.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-amber-500 transition-colors"
                        >
                          <Video className="h-4 w-4" />
                          <span>Watch Site Video</span>
                        </a>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
