'use client';

import Link from 'next/link';
import { 
  Building2, 
  Paintbrush, 
  Wrench, 
  Zap, 
  Hammer, 
  HelpCircle, 
  ChevronRight, 
  Star, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Briefcase 
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const services = [
    {
      title: 'Architectural Design',
      desc: 'Modern 2D planning, 3D front elevations, and structural layout design modeled by senior designers.',
      icon: Paintbrush,
      color: 'from-amber-400 to-amber-500',
    },
    {
      title: 'Building Construction',
      desc: 'End-to-end commercial and residential building construction from excavation to finishing with premium quality materials.',
      icon: Building2,
      color: 'from-orange-400 to-orange-500',
    },
    {
      title: 'Interior Design',
      desc: 'Smart interior floor planning, custom modular kitchens, wood partition layouts, and ambient false ceiling setups.',
      icon: Hammer,
      color: 'from-yellow-400 to-yellow-500',
    },
    {
      title: 'Plumbing & Drainage',
      desc: 'Complete concealed CPVC plumbing, toilet fittings installation, drainage sewer systems, and water supply piping.',
      icon: Wrench,
      color: 'from-blue-400 to-blue-500',
    },
    {
      title: 'Electrical Work',
      desc: 'Concealed internal wiring layout, DB box board fitting, smart automation installation, and high-safety earthing.',
      icon: Zap,
      color: 'from-amber-500 to-orange-600',
    },
    {
      title: 'Renovation & Remodeling',
      desc: 'Structural alteration, wall dismantling, floor retiling, structural restoration, and exterior repainting.',
      icon: Building2,
      color: 'from-rose-400 to-rose-500',
    },
  ];

  const highlights = [
    { value: '10+', label: 'Completed Projects' },
    { value: '5', label: 'Professional Engineers' },
    { value: '100%', label: 'Transparent Work Process' },
    { value: 'On-Time', label: 'Project Delivery' },
  ];

  const benefits = [
    { title: 'Experienced Engineering Team', desc: 'Managed directly by qualified civil and structural engineers.' },
    { title: 'Transparent Pricing', desc: 'No hidden charges, detailed item-wise estimates before starting.' },
    { title: 'Modern Design & Planning', desc: 'Vastu-compliant, space-optimized 3D elevations and layouts.' },
    { title: 'On-Time Delivery', desc: 'Strict milestone tracking to ensure projects are handed over on schedule.' },
  ];

  const testimonials = [
    {
      name: 'Dr. Alok Ranjan',
      role: 'Villa Owner',
      location: 'Danapur, Patna',
      rating: 5,
      comment: 'AR Buildcraft delivered our duplex home exactly as per the 3D drawing. The engineering team was highly professional and transparent about materials.',
    },
    {
      name: 'Manoj Singh',
      role: 'Commercial Developer',
      location: 'Kankarbagh, Patna',
      rating: 5,
      comment: 'Amazing experience. They completed the concrete framework of my commercial building 15 days ahead of schedule. Highly recommended for quality work in Bihar!',
    },
  ];

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900 via-black to-black py-20 px-4 sm:px-6 lg:px-8 border-b border-white/5">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/5 px-3 py-1 text-xs font-semibold text-amber-500 mb-6"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Patna's Premier Construction & Design Partner</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl"
          >
            Designing Modern Spaces. <br />
            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 bg-clip-text text-transparent">
              Building Trust.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 mx-auto max-w-2xl text-base sm:text-lg text-gray-400 leading-relaxed"
          >
            At AR Buildcraft Infra Tech, we specialize in high-quality architectural design, structural construction, electrical, plumbing, interior styling, and renovations across Bihar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href="/book"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-amber-500 px-6 py-3.5 text-base font-bold text-black hover:bg-amber-600 transition-all shadow-[0_4px_20px_rgba(245,158,11,0.4)] hover:scale-[1.02]"
            >
              Book Site Visit (₹1200)
            </Link>
            <Link
              href="/services"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900/50 hover:bg-zinc-900 px-6 py-3.5 text-base font-bold text-white hover:border-zinc-500 transition-all"
            >
              Explore Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="bg-zinc-950 py-12 border-b border-white/5 relative z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {highlights.map((stat, idx) => (
              <div key={idx} className="p-4 border border-white/5 bg-zinc-900/30 rounded-xl">
                <p className="text-3xl font-extrabold text-amber-500 sm:text-4xl">{stat.value}</p>
                <p className="mt-1 text-xs sm:text-sm text-gray-400 font-medium uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section className="bg-zinc-950 py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-amber-500">What We Do</h2>
            <p className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">Our Specializations</p>
            <p className="mt-4 text-gray-400">Professional infrastructure services tailored for residential, commercial, and interior spaces.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="flex flex-col justify-between p-6 rounded-2xl border border-zinc-850 bg-zinc-900/30 hover:bg-zinc-900/60 transition-all duration-300"
                >
                  <div>
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${srv.color} text-black mb-6 shadow-md`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-3">{srv.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed mb-6">{srv.desc}</p>
                  </div>
                  <Link
                    href="/services"
                    className="inline-flex items-center text-xs font-bold text-amber-500 hover:text-amber-400 group"
                  >
                    <span>Read Details</span>
                    <ChevronRight className="h-3.5 w-3.5 ml-1 transition-transform group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. ABOUT & WHY CHOOSE US */}
      <section className="bg-zinc-900/20 py-20 px-4 sm:px-6 lg:px-8 border-t border-b border-white/5">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <h2 className="text-xs font-bold uppercase tracking-widest text-amber-500">About the Company</h2>
              <h3 className="text-3xl font-extrabold text-white sm:text-4xl">
                Reliable, Transparent, and Customer-Focused Construction
              </h3>
              <p className="text-gray-400 leading-relaxed">
                At AR Buildcraft Infra Tech, we turn ideas into reality through smart planning, quality execution, and timely delivery. With our dedicated team of 5 skilled engineers, we have delivered 10+ residential and commercial projects across Bihar.
              </p>
              
              <div className="border-l-2 border-amber-500 pl-4 space-y-4 py-2">
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Our Mission</h4>
                  <p className="text-sm text-gray-400">To provide affordable, modern, and trustworthy construction solutions that combine innovation and quality.</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Our Vision</h4>
                  <p className="text-sm text-gray-400">To become Bihar's most trusted infrastructure provider by building long-term client relationships through quality delivery.</p>
                </div>
              </div>
            </div>

            {/* Right Column (Benefits Grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {benefits.map((bnf, idx) => (
                <div key={idx} className="p-5 border border-zinc-800 bg-zinc-900/40 rounded-xl space-y-3">
                  <div className="h-8 w-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500">
                    <ShieldCheck className="h-4.5 w-4.5" />
                  </div>
                  <h4 className="font-bold text-white text-sm">{bnf.title}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{bnf.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. DYNAMIC CALL TO ACTION */}
      <section className="bg-gradient-to-br from-amber-500 to-orange-600 py-16 px-4 sm:px-6 lg:px-8 text-black text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-amber-400/20 via-transparent to-transparent" />
        <div className="mx-auto max-w-4xl relative z-10">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">Ready to Start Your Construction Project?</h2>
          <p className="mt-4 max-w-xl mx-auto font-medium text-black/80 text-sm sm:text-base">
            Book a professional site visit consultation for ₹1200. Our senior engineer will inspect your location, outline options, and deliver a detailed structure estimate.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/book"
              className="inline-flex items-center justify-center rounded-lg bg-black px-6 py-3.5 text-base font-bold text-amber-500 hover:bg-zinc-950 transition-colors shadow-xl"
            >
              Book Site Visit (₹1200)
            </Link>
            <a
              href="tel:+919876543210"
              className="inline-flex items-center justify-center rounded-lg border border-black/30 hover:border-black bg-transparent px-6 py-3.5 text-base font-bold text-black transition-colors"
            >
              Contact Us: +91 98765 43210
            </a>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION */}
      <section className="bg-zinc-950 py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-amber-500">Reviews</h2>
            <p className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">Client Testimonials</p>
            <p className="mt-4 text-gray-400">Hear directly from residential and commercial clients who built with us in Bihar.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="p-6 rounded-2xl border border-zinc-850 bg-zinc-900/30 flex flex-col justify-between">
                <p className="text-gray-300 italic leading-relaxed text-sm mb-6">"{t.comment}"</p>
                <div className="flex items-center justify-between border-t border-zinc-800/60 pt-4">
                  <div>
                    <h4 className="font-bold text-white text-sm">{t.name}</h4>
                    <p className="text-xs text-gray-500 font-medium mt-0.5">{t.role} — {t.location}</p>
                  </div>
                  <div className="flex gap-0.5 text-amber-500">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="h-4.5 w-4.5 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
