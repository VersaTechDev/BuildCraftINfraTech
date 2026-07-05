'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { 
  Search, 
  MapPin, 
  User, 
  Phone, 
  Calendar, 
  Wrench, 
  CheckCircle2, 
  Clock, 
  CalendarCheck, 
  HardHat, 
  Home as HomeIcon,
  HelpCircle,
  FileText
} from 'lucide-react';
import { motion } from 'framer-motion';

interface BookingDetail {
  _id: string;
  client: { name: string; mobile: string; email: string; address: string };
  serviceDetails: { serviceType: string; propertyType: string; plotSize: number; budget: string; description?: string };
  siteVisit: { preferredDate: string; scheduledDate?: string; charge: number; paymentStatus: string };
  status: 'pending' | 'approved' | 'rejected' | 'scheduled' | 'in_progress' | 'completed';
  assignedEngineer?: { name: string; mobile: string; role: string; email: string };
  adminNotes?: string;
  createdAt: string;
}

function TrackBookingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const [queryVal, setQueryVal] = useState('');
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [bookings, setBookings] = useState<BookingDetail[]>([]);

  const queryId = searchParams.get('id');

  // Trigger search if Booking ID is passed in the URL (e.g. from redirect)
  useEffect(() => {
    if (queryId) {
      setQueryVal(queryId);
      performSearch(queryId);
    }
  }, [queryId]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!queryVal.trim()) {
      alert('Please enter a booking ID or mobile number.');
      return;
    }
    // Update URL query parameter without refresh
    router.push(`/track?id=${queryVal.trim()}`);
    performSearch(queryVal.trim());
  };

  const performSearch = async (val: string) => {
    setLoading(true);
    setSearched(true);
    try {
      const isMobile = val.match(/^\d{10}$/);
      const endpoint = isMobile ? `/api/bookings?mobile=${val}` : `/api/bookings?id=${val}`;
      
      const res = await fetch(endpoint);
      const json = await res.json();
      
      if (json.success && json.data) {
        setBookings(json.data);
      } else {
        setBookings([]);
      }
    } catch (err) {
      console.error('Error tracking booking:', err);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusStep = (status: string) => {
    switch (status) {
      case 'pending': return 1;
      case 'approved': 
      case 'scheduled': return 2;
      case 'in_progress': return 3;
      case 'completed': return 4;
      default: return 1;
    }
  };

  const steps = [
    { title: 'Booking Paid', desc: '₹1200 visit charge verified', icon: CheckCircle2 },
    { title: 'Site Inspection', desc: 'Engineer visit scheduled', icon: CalendarCheck },
    { title: 'Design & Estimations', desc: 'Core execution in-progress', icon: HardHat },
    { title: 'Project Completed', desc: 'Handed over successfully', icon: HomeIcon }
  ];

  return (
    <div className="flex flex-col w-full py-16 px-4 sm:px-6 lg:px-8 bg-zinc-950">
      <div className="mx-auto max-w-3xl w-full">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Track Your <span className="text-amber-500">Project Progress</span>
          </h1>
          <p className="mt-3 text-sm text-gray-400">
            Enter your 10-digit mobile number or unique Booking ID below to fetch real-time site inspections, architectural design phases, and build logs.
          </p>
        </div>

        {/* Search Input Bar */}
        <form onSubmit={handleSearchSubmit} className="mb-12">
          <div className="relative flex items-center">
            <Search className="absolute left-4 h-5 w-5 text-zinc-500" />
            <input
              type="text"
              placeholder="Enter Booking ID (e.g. 64b8...) or 10-digit Mobile Number"
              value={queryVal}
              onChange={(e) => setQueryVal(e.target.value)}
              className="w-full rounded-xl border border-zinc-850 bg-zinc-900/30 py-4 pl-12 pr-32 text-sm text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/25 placeholder-zinc-650"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-2 rounded-lg bg-amber-500 px-5 py-2 text-xs font-bold text-black hover:bg-amber-600 transition-colors shadow"
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>
        </form>

        {/* Results Container */}
        {loading ? (
          <div className="animate-pulse space-y-6">
            <div className="h-40 rounded-xl bg-zinc-900/40 border border-zinc-900" />
            <div className="h-60 rounded-xl bg-zinc-900/40 border border-zinc-900" />
          </div>
        ) : searched && bookings.length === 0 ? (
          <div className="text-center py-12 border border-zinc-900 bg-zinc-900/10 rounded-2xl">
            <HelpCircle className="mx-auto h-12 w-12 text-zinc-700 mb-3" />
            <h3 className="text-lg font-bold text-white">No Bookings Found</h3>
            <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto">
              We couldn't find any booking associated with "{queryVal}". Make sure the ID is correct or enter the exact mobile number used during payment.
            </p>
          </div>
        ) : searched ? (
          <div className="space-y-10">
            {bookings.map((booking) => {
              const currentStep = getStatusStep(booking.status);

              return (
                <div key={booking._id} className="space-y-8">
                  {/* Status Banner */}
                  <div className="rounded-xl border border-zinc-850 bg-zinc-900/30 p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800/60 pb-4 mb-4">
                      <div>
                        <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider block">Project Booking ID</span>
                        <span className="text-xs font-mono font-bold text-amber-500 select-all">{booking._id}</span>
                      </div>
                      <div className="text-left md:text-right">
                        <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider block">Current Status</span>
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize border mt-1 ${
                          booking.status === 'completed'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                            : booking.status === 'pending'
                            ? 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                            : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                        }`}>
                          {booking.status.replace('_', ' ')}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">Service Requested</p>
                        <p className="font-bold text-white mt-0.5">{booking.serviceDetails.serviceType}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">Visit Preferred Date</p>
                        <p className="font-bold text-white mt-0.5">{new Date(booking.siteVisit.preferredDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>

                  {/* Visual Tracker */}
                  <div className="rounded-xl border border-zinc-850 bg-zinc-900/30 p-6 space-y-8">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Milestone Timeline</h3>
                    
                    <div className="relative pl-8 space-y-8 before:absolute before:left-3.5 before:top-2.5 before:bottom-2.5 before:w-0.5 before:bg-zinc-850">
                      {steps.map((st, idx) => {
                        const stepNum = idx + 1;
                        const isDone = currentStep >= stepNum || booking.status === 'completed';
                        const isActive = currentStep === stepNum && booking.status !== 'completed';
                        const StepIcon = st.icon;

                        return (
                          <div key={idx} className="relative">
                            {/* Bullet */}
                            <div className={`absolute -left-8.5 top-0.5 flex h-7.5 w-7.5 items-center justify-center rounded-full border transition-all ${
                              isDone
                                ? 'bg-amber-500 border-amber-500 text-black shadow-md shadow-amber-500/10'
                                : 'bg-zinc-950 border-zinc-850 text-gray-500'
                            }`}>
                              <StepIcon className="h-4 w-4" />
                            </div>
                            
                            {/* Text */}
                            <div className="pl-2">
                              <h4 className={`text-sm font-bold ${isDone ? 'text-white' : 'text-gray-550'}`}>{st.title}</h4>
                              <p className={`text-xs mt-0.5 ${isActive ? 'text-amber-500' : 'text-gray-400'}`}>{st.desc}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Personnel Details */}
                  {booking.assignedEngineer && (
                    <div className="rounded-xl border border-zinc-850 bg-zinc-900/30 p-6 space-y-4">
                      <div className="flex items-center gap-2">
                        <HardHat className="h-5 w-5 text-amber-500" />
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider">Assigned Inspector Details</h3>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm pt-2 border-t border-zinc-800/40">
                        <div>
                          <p className="text-xs text-gray-500 uppercase font-semibold">Engineer Name</p>
                          <p className="font-bold text-white mt-0.5">{booking.assignedEngineer.name}</p>
                          <p className="text-xs text-gray-400 capitalize">{booking.assignedEngineer.role.replace('_', ' ')}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase font-semibold">Contact Mobile</p>
                          <p className="font-bold text-white mt-0.5">{booking.assignedEngineer.mobile}</p>
                          <p className="text-xs text-gray-400">{booking.assignedEngineer.email}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Admin notes */}
                  {booking.adminNotes && (
                    <div className="rounded-xl border border-zinc-850 bg-zinc-900/30 p-6 space-y-2">
                      <div className="flex items-center gap-2">
                        <FileText className="h-5 w-5 text-amber-500" />
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider">Site Inspection Updates</h3>
                      </div>
                      <p className="text-sm text-gray-300 leading-relaxed pt-2 border-t border-zinc-800/40">
                        {booking.adminNotes}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default function TrackBooking() {
  return (
    <Suspense fallback={
      <div className="flex flex-col w-full py-16 px-4 sm:px-6 lg:px-8 bg-zinc-950 min-h-screen items-center justify-center animate-pulse">
        <div className="mx-auto max-w-3xl w-full space-y-6">
          <div className="h-40 rounded-xl bg-zinc-900/40 border border-zinc-900" />
          <div className="h-60 rounded-xl bg-zinc-900/40 border border-zinc-900" />
        </div>
      </div>
    }>
      <TrackBookingContent />
    </Suspense>
  );
}
