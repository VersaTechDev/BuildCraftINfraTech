'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Building2, 
  IndianRupee, 
  CalendarCheck, 
  Loader2, 
  TrendingUp, 
  Clock, 
  Database,
  ArrowRight,
  User,
  ShieldAlert
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';

interface StatsData {
  totalBookings: number;
  pendingBookings: number;
  totalRevenue: number;
  activeProjects: number;
  completedProjects: number;
  recentBookings: any[];
  chartData: any[];
}

export default function AdminDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [stats, setStats] = useState<StatsData | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  // Auth Guard
  useEffect(() => {
    setIsMounted(true);
    if (localStorage.getItem('admin_authenticated') !== 'true') {
      router.push('/admin/login');
    } else {
      fetchStats();
    }
  }, [router]);

  async function fetchStats() {
    try {
      const res = await fetch('/api/admin/dashboard-stats');
      const json = await res.json();
      if (json.success) {
        setStats(json.data);
      }
    } catch (err) {
      console.error('Error fetching dashboard stats:', err);
    } finally {
      setLoading(false);
    }
  }

  const handleSeedDatabase = async () => {
    setSeeding(true);
    try {
      const res = await fetch('/api/admin/seed');
      const json = await res.json();
      if (json.success) {
        alert(json.message);
        fetchStats();
      } else {
        alert('Seeding failed: ' + json.error);
      }
    } catch (err) {
      console.error('Seeding API failed:', err);
    } finally {
      setSeeding(false);
    }
  };

  if (!isMounted || loading || !stats) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-amber-500" />
      </div>
    );
  }

  const numericCards = [
    {
      title: 'Total Bookings',
      value: stats.totalBookings,
      desc: `${stats.pendingBookings} awaiting approval`,
      icon: CalendarCheck,
      color: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    },
    {
      title: 'Paid Revenue',
      value: `₹${stats.totalRevenue.toLocaleString('en-IN')}`,
      desc: 'From site visit charges',
      icon: IndianRupee,
      color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    },
    {
      title: 'Active Projects',
      value: stats.activeProjects,
      desc: `${stats.completedProjects} handed over`,
      icon: Building2,
      color: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
    },
  ];

  return (
    <div className="space-y-10">
      
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-900 pb-6">
        <div>
          <h2 className="text-2xl font-extrabold text-white">Dashboard Overview</h2>
          <p className="text-xs text-gray-400 mt-1">Real-time statistics monitoring and booking log analysis</p>
        </div>

        {/* Seed Button */}
        <button
          onClick={handleSeedDatabase}
          disabled={seeding}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 px-4 py-2.5 text-xs font-semibold text-gray-300 hover:text-white transition-all disabled:opacity-50"
        >
          {seeding ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Database className="h-4 w-4 text-amber-500" />
          )}
          <span>Seed Initial Database</span>
        </button>
      </div>

      {/* Numeric Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {numericCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div key={idx} className={`p-6 rounded-2xl border bg-zinc-900/10 flex items-center justify-between ${card.color}`}>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{card.title}</p>
                <p className="text-3xl font-extrabold text-white">{card.value}</p>
                <p className="text-[10px] text-gray-500 font-medium">{card.desc}</p>
              </div>
              <div className="h-12 w-12 rounded-xl flex items-center justify-center border border-current/10">
                <Icon className="h-6 w-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Bookings Graph */}
        <div className="rounded-2xl border border-zinc-900 bg-zinc-900/10 p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Bookings Overview</h3>
            <span className="text-[10px] font-semibold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded uppercase">Monthly Volume</span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <XAxis dataKey="month" stroke="#71717a" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#71717a" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }}
                  labelStyle={{ color: '#ffffff', fontWeight: 'bold' }}
                />
                <Bar dataKey="bookings" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue Graph */}
        <div className="rounded-2xl border border-zinc-900 bg-zinc-900/10 p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Revenue Overview</h3>
            <span className="text-[10px] font-semibold text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded uppercase">INR (₹)</span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <XAxis dataKey="month" stroke="#71717a" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#71717a" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }}
                  labelStyle={{ color: '#ffffff', fontWeight: 'bold' }}
                />
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Recent Bookings Table Section */}
      <div className="rounded-2xl border border-zinc-900 bg-zinc-900/10 p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Recent Visit Requests</h3>
          <button
            onClick={() => router.push('/admin/bookings')}
            className="inline-flex items-center gap-1 text-xs font-bold text-amber-500 hover:text-amber-400 group"
          >
            <span>View All Bookings</span>
            <ArrowRight className="h-3.5 w-3.5 ml-0.5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="overflow-x-auto border border-zinc-900 rounded-xl bg-zinc-950">
          <table className="w-full text-left text-sm text-gray-400 border-collapse">
            <thead>
              <tr className="border-b border-zinc-900 bg-zinc-900/20 text-xs font-semibold uppercase tracking-wider text-gray-500">
                <th className="p-4">Client</th>
                <th className="p-4">Service</th>
                <th className="p-4">Booking Date</th>
                <th className="p-4">Status</th>
                <th className="p-4">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900">
              {stats.recentBookings.map((bk, idx) => (
                <tr key={bk._id || idx} className="hover:bg-zinc-900/20 transition-colors">
                  <td className="p-4">
                    <div className="font-bold text-white flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-zinc-550 shrink-0" />
                      <span>{bk.client.name}</span>
                    </div>
                    <span className="text-[10px] text-gray-500 font-medium block mt-0.5">{bk.client.mobile}</span>
                  </td>
                  <td className="p-4 text-xs font-bold text-gray-300">
                    {bk.serviceDetails.serviceType}
                  </td>
                  <td className="p-4 text-xs">
                    {new Date(bk.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider border ${
                      bk.status === 'pending'
                        ? 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                        : bk.status === 'completed'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                    }`}>
                      {bk.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`text-xs font-semibold ${
                      bk.siteVisit.paymentStatus === 'paid' ? 'text-emerald-500' : 'text-rose-500'
                    }`}>
                      {bk.siteVisit.paymentStatus === 'paid' ? 'Verified Paid' : 'Unpaid'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
