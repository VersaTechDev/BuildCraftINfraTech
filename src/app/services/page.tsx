'use client';

import Link from 'next/link';
import { 
  Paintbrush, 
  Building, 
  Hammer, 
  Wrench, 
  Zap, 
  RefreshCw, 
  Compass, 
  CheckCircle2, 
  ArrowRight 
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function ServicesPage() {
  const serviceList = [
    {
      title: 'Architectural Design',
      icon: Paintbrush,
      badge: 'Planning & Design',
      description: 'Custom, modern blueprints and 3D elevations. We handle building approvals, structural planning, and Vastu-compliant layout mapping.',
      details: [
        '2D Architectural Floor Plans',
        '3D Elevation Models & Renders',
        'Structural Design & Column Layouts',
        'Municipal Building Approval Support',
        'Vastu Shastra Compliance Consultation'
      ],
      charge: 'Standard Rate: Charged per sq.ft of built-up area.'
    },
    {
      title: 'Building Construction',
      icon: Building,
      badge: 'Core Construction',
      description: 'End-to-end building construction under strict engineering supervision. We manage procurement of raw materials, labor, foundation works, brickwork, slab casting, and plastering.',
      details: [
        'Excavation & Foundation Casting',
        'RCC Framework (Columns, Beams, Slabs)',
        'Brick Masonry & Internal Partitions',
        'High-Grade Plastering & Waterproofing',
        'Material Procurement (Cement, Steel, Bricks)'
      ],
      charge: 'Turnkey Contract: Customized rate estimates provided post site inspection.'
    },
    {
      title: 'Interior Design',
      icon: Hammer,
      badge: 'Interiors',
      description: 'Styling and layout customization for commercial showrooms and residential flats. We design modular setups, wardrobe units, false ceilings, and ambient lightning layouts.',
      details: [
        'Modular Kitchen Cabinets & Fittings',
        'Wooden Wall Panels & TV Unit Partitions',
        'PVC / Gypsum False Ceiling Work',
        'Premium Wall Painting & Wallpaper Accents',
        'Flooring Installation (Vitrified, Wooden, Granite)'
      ],
      charge: 'Customized Quotes: Tailored based on space and material grades.'
    },
    {
      title: 'Plumbing Work',
      icon: Wrench,
      badge: 'Utilities',
      description: 'Complete plumbing routing, installation of bathroom sanitaryware, septic tanks construction, and storm water drainage installations.',
      details: [
        'Concealed CPVC/UPVC Piping & Routing',
        'Toilet & Bathroom Sanitaryware Installation',
        'Overhead Tank & Boring Connections',
        'Septic Tank Design & Construction',
        'Leakage Detection & Restorations'
      ],
      charge: 'Consultation Visit: ₹1200 inspection booking.'
    },
    {
      title: 'Electrical Work',
      icon: Zap,
      badge: 'Utilities',
      description: 'High-safety interior wiring, switchboard configurations, electrical distribution board settings, and smart appliance automation.',
      details: [
        'Concealed PVC Pipe Routing in Slabs & Walls',
        'FR (Flame Retardant) Copper Wire Pulling',
        'DB Box MCB/ELCB Installation',
        'Switchboard & LED Light Fixture Fitting',
        'Earthing Pit Installation & Safety Checks'
      ],
      charge: 'Repair & Installation: Charged based on point-wiring or modular counts.'
    },
    {
      title: 'Renovation & Remodeling',
      icon: RefreshCw,
      badge: 'Restoration',
      description: 'Remodel outdated spaces, extend floors, tear down non-load-bearing walls, replace old bathroom fittings, and restore cracked building exterior plasters.',
      details: [
        'Wall Dismantling & Structural Extensions',
        'Bathroom & Kitchen Tiles Replacement',
        'Roof Leakage Restoration & Chemical Coating',
        'External Wall Damp Treatment & Painting',
        'Retrofitting Steel Bars in Sagging Beams'
      ],
      charge: 'Renovation Estimate: Quoted post site measurement.'
    },
    {
      title: 'Real Estate Consultation',
      icon: Compass,
      badge: 'Consultancy',
      description: 'Expert consultation on plot feasibility, property valuations, structural fitness inspection of old houses, and layout optimization ideas for buying property.',
      details: [
        'Plot Geometry & Elevation Feasibility',
        'Commercial Space Layout Soundness',
        'Old House Structural Fitness Certificates',
        'Investment Location Feasibility reports in Bihar'
      ],
      charge: 'Consultation Fee: ₹1200 site visit session.'
    }
  ];

  return (
    <div className="flex flex-col w-full py-16 px-4 sm:px-6 lg:px-8 bg-zinc-950">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Our Construction & <span className="text-amber-500">Design Services</span>
          </h1>
          <p className="mt-4 text-base text-gray-400 max-w-2xl mx-auto">
            From architectural modeling to structural frame construction, plumbing layouts, electrical routing, and designer interior styling—we offer all solutions under one roof.
          </p>
        </div>

        {/* Services Showcase */}
        <div className="space-y-16">
          {serviceList.map((srv, index) => {
            const Icon = srv.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5 }}
                className={`flex flex-col lg:flex-row gap-8 items-stretch p-8 rounded-2xl border border-zinc-900 bg-zinc-900/20 hover:border-zinc-850 transition-colors ${
                  isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Visual / Left */}
                <div className="flex-1 flex flex-col justify-between space-y-6">
                  <div>
                    <span className="inline-flex items-center rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-500 mb-4">
                      {srv.badge}
                    </span>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500 text-black">
                        <Icon className="h-5.5 w-5.5" />
                      </div>
                      <h2 className="text-xl font-bold text-white sm:text-2xl">{srv.title}</h2>
                    </div>
                    <p className="mt-4 text-sm text-gray-400 leading-relaxed">
                      {srv.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-zinc-800/60">
                    <p className="text-xs font-semibold uppercase tracking-wider text-amber-500">Pricing Info</p>
                    <p className="text-sm font-semibold text-gray-300 mt-1">{srv.charge}</p>
                  </div>
                </div>

                {/* Checklist / Right */}
                <div className="flex-1 border-t lg:border-t-0 lg:border-l border-zinc-800/60 pt-6 lg:pt-0 lg:pl-8 flex flex-col justify-between">
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">What's Included:</h3>
                    <ul className="space-y-2.5">
                      {srv.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-400">
                          <CheckCircle2 className="h-4.5 w-4.5 text-amber-500 shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4">
                    <Link
                      href="/book"
                      className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-bold text-black hover:bg-amber-600 transition-colors shadow-lg"
                    >
                      <span>Book Consultation</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
