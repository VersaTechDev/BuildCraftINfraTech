'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Plus, Trash2, MapPin, Image as ImageIcon, CheckCircle, Video, Star } from 'lucide-react';

interface Project {
  _id: string;
  title: string;
  description: string;
  category: 'ongoing' | 'completed' | '3d_design';
  location: string;
  images: string[];
  videoUrl?: string;
  featured: boolean;
  createdAt: string;
}

export default function AdminProjectsCMS() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);

  // Form fields
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<'ongoing' | 'completed' | '3d_design'>('completed');
  const [location, setLocation] = useState('');
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [featured, setFeatured] = useState(false);
  
  const [submitting, setSubmitting] = useState(false);

  // Auth check and load data
  useEffect(() => {
    if (localStorage.getItem('admin_authenticated') !== 'true') {
      router.push('/admin/login');
    } else {
      fetchProjects();
    }
  }, [router]);

  async function fetchProjects() {
    try {
      const res = await fetch('/api/projects');
      const json = await res.json();
      if (json.success) {
        setProjects(json.data);
      }
    } catch (err) {
      console.error('Error fetching CMS projects:', err);
    } finally {
      setLoading(false);
    }
  }

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !location || !imageUrlInput) {
      alert('Please fill out all required fields.');
      return;
    }

    setSubmitting(true);
    try {
      // Split image URLs by comma or space and clean them
      const imageArray = imageUrlInput
        .split(',')
        .map((url) => url.trim())
        .filter((url) => url.length > 0);

      const projectPayload = {
        title,
        description,
        category,
        location,
        images: imageArray,
        videoUrl: videoUrl || undefined,
        featured
      };

      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(projectPayload)
      });
      const json = await response.json();

      if (json.success) {
        alert('Project added to portfolio CMS!');
        // Clear form
        setTitle('');
        setDescription('');
        setLocation('');
        setImageUrlInput('');
        setVideoUrl('');
        setFeatured(false);
        
        // Refresh local projects
        fetchProjects();
      } else {
        alert('Failed to add project: ' + json.error);
      }
    } catch (err: any) {
      console.error('Error adding project:', err);
      alert('Error: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project from the showcase?')) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: 'DELETE'
      });
      const json = await res.json();

      if (json.success) {
        alert('Project deleted successfully.');
        setProjects((prev) => prev.filter((p) => p._id !== id));
      } else {
        alert('Deletion failed: ' + json.error);
      }
    } catch (err: any) {
      console.error('Deletion error:', err);
      alert('Error: ' + err.message);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-amber-500" />
      </div>
    );
  }

  return (
    <div className="space-y-10">
      
      {/* Header */}
      <div className="border-b border-zinc-900 pb-5">
        <h2 className="text-2xl font-extrabold text-white">Project Showcase CMS</h2>
        <p className="text-xs text-gray-400 mt-1">Upload recent construction sites, finished interiors, or architectural 3D models</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Uploader Form */}
        <div className="lg:col-span-5 rounded-2xl border border-zinc-900 bg-zinc-900/10 p-6 space-y-6">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Add New Project</h3>
            <p className="text-[10px] text-gray-500 mt-0.5">Fill in descriptions and photo URLs to update your portfolio</p>
          </div>

          <form onSubmit={handleCreateProject} className="space-y-4">
            <div>
              <label className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">Project Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Modern duplex exterior design"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-lg border border-zinc-850 bg-zinc-900/20 py-2.5 px-3 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full rounded-lg border border-zinc-850 bg-zinc-900/20 py-2.5 px-3 text-sm text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="completed">Completed Site</option>
                  <option value="ongoing">Ongoing Site</option>
                  <option value="3d_design">3D Design Render</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">Location</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Patna, Bihar"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full rounded-lg border border-zinc-850 bg-zinc-900/20 py-2.5 px-3 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">Image URLs (comma separated)</label>
              <input
                type="text"
                required
                placeholder="https://images.unsplash.com/photo-..., https://..."
                value={imageUrlInput}
                onChange={(e) => setImageUrlInput(e.target.value)}
                className="w-full rounded-lg border border-zinc-850 bg-zinc-900/20 py-2.5 px-3 text-sm text-white focus:outline-none focus:border-amber-500"
              />
              <p className="text-[9px] text-zinc-550 mt-1 leading-relaxed">
                Provide Unsplash or Cloudinary image links. Separate multiple images with a comma.
              </p>
            </div>

            <div>
              <label className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">Drone/Walkthrough Video URL (Optional)</label>
              <input
                type="text"
                placeholder="https://youtube.com/watch?v=..."
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                className="w-full rounded-lg border border-zinc-850 bg-zinc-900/20 py-2.5 px-3 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">Project Detailed Description</label>
              <textarea
                rows={3}
                required
                placeholder="Detail materials used, structural specifications, architectural elevation style, etc."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-lg border border-zinc-850 bg-zinc-900/20 py-2.5 px-3 text-sm text-white focus:outline-none focus:border-amber-500 resize-none"
              />
            </div>

            <div className="flex items-center gap-2 p-1.5 border border-zinc-900 bg-zinc-950/40 rounded-lg">
              <input
                type="checkbox"
                id="featured"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="rounded border-zinc-800 text-amber-500 focus:ring-0 focus:ring-offset-0 bg-transparent h-4 w-4"
              />
              <label htmlFor="featured" className="text-xs font-semibold text-gray-300 select-none cursor-pointer flex items-center gap-1">
                <Star className={`h-3.5 w-3.5 ${featured ? 'fill-amber-500 text-amber-500' : 'text-zinc-650'}`} />
                <span>Feature on Landing Page Showcase</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 py-3 text-sm font-bold text-black hover:bg-amber-600 transition-colors shadow-lg disabled:opacity-50"
            >
              {submitting ? (
                <Loader2 className="h-4.5 w-4.5 animate-spin" />
              ) : (
                <Plus className="h-4.5 w-4.5" />
              )}
              <span>Publish Project</span>
            </button>
          </form>
        </div>

        {/* Right: Existing Showcase list */}
        <div className="lg:col-span-7 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Current Portfolio Showcase</h3>
            <p className="text-[10px] text-gray-500 mt-0.5">List of items displaying on the public portfolio gallery ({projects.length})</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[70vh] overflow-y-auto pr-2">
            {projects.map((proj) => (
              <div
                key={proj._id}
                className="group border border-zinc-900 bg-zinc-900/20 rounded-xl overflow-hidden hover:border-zinc-850 transition-colors flex flex-col justify-between"
              >
                {/* Image & tag */}
                <div className="relative aspect-video bg-zinc-950">
                  <img
                    src={proj.images[0] || 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80'}
                    alt={proj.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute top-2 left-2">
                    <span className="inline-flex items-center rounded bg-black/60 backdrop-blur px-2 py-0.5 text-[9px] font-bold uppercase text-amber-500">
                      {proj.category}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 flex-grow flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-1 text-[10px] text-amber-500 font-semibold uppercase">
                      <MapPin className="h-3 w-3" />
                      <span>{proj.location}</span>
                    </div>
                    <h4 className="font-bold text-white text-sm mt-1 leading-tight group-hover:text-amber-500 transition-colors">
                      {proj.title}
                    </h4>
                  </div>

                  <div className="flex justify-between items-center border-t border-zinc-900/60 pt-3">
                    <span className="text-[9px] text-gray-500">Added: {new Date(proj.createdAt).toLocaleDateString()}</span>
                    
                    <button
                      onClick={() => handleDeleteProject(proj._id)}
                      className="text-rose-400 hover:text-rose-500 p-1.5 hover:bg-rose-500/10 rounded transition-colors"
                      title="Delete project from portfolio"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {projects.length === 0 && (
              <div className="col-span-2 text-center py-12 text-xs text-gray-500">
                No projects found in the database. Use the "Seed Initial Database" button on the Overview Stats tab to populate sample projects.
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
