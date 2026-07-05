'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Loader2, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  FileText, 
  UserCheck, 
  HardHat, 
  AlertCircle,
  Clock,
  CheckCircle2,
  BookmarkCheck
} from 'lucide-react';

interface Employee {
  _id: string;
  name: string;
  role: string;
}

interface Booking {
  _id: string;
  client: { name: string; mobile: string; email: string; address: string };
  serviceDetails: { serviceType: string; propertyType: string; plotSize: number; budget: string; description?: string };
  siteVisit: { preferredDate: string; scheduledDate?: string; charge: number; paymentStatus: string };
  status: 'pending' | 'approved' | 'rejected' | 'scheduled' | 'in_progress' | 'completed';
  assignedEngineer?: any; // populated or ID
  adminNotes?: string;
  createdAt: string;
}

export default function AdminBookings() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [filter, setFilter] = useState('all');

  // Fields to update
  const [status, setStatus] = useState<string>('');
  const [scheduledDate, setScheduledDate] = useState<string>('');
  const [assignedEngineerId, setAssignedEngineerId] = useState<string>('');
  const [adminNotes, setAdminNotes] = useState<string>('');
  const [updating, setUpdating] = useState(false);

  // Auth Guard & Loading Data
  useEffect(() => {
    if (localStorage.getItem('admin_authenticated') !== 'true') {
      router.push('/admin/login');
    } else {
      loadData();
    }
  }, [router]);

  async function loadData() {
    setLoading(true);
    try {
      const bRes = await fetch('/api/admin/bookings');
      const bJson = await bRes.json();
      
      const eRes = await fetch('/api/admin/employees');
      const eJson = await eRes.json();

      if (bJson.success) {
        setBookings(bJson.data);
        if (bJson.data.length > 0) {
          selectBookingItem(bJson.data[0]);
        }
      }
      if (eJson.success) {
        setEmployees(eJson.data);
      }
    } catch (err) {
      console.error('Error loading admin bookings data:', err);
    } finally {
      setLoading(false);
    }
  }

  const selectBookingItem = (bk: Booking) => {
    setSelectedBooking(bk);
    setStatus(bk.status);
    setAdminNotes(bk.adminNotes || '');
    
    // Set scheduled date formatted for input (YYYY-MM-DD)
    if (bk.siteVisit.scheduledDate) {
      setScheduledDate(new Date(bk.siteVisit.scheduledDate).toISOString().split('T')[0]);
    } else {
      setScheduledDate(new Date(bk.siteVisit.preferredDate).toISOString().split('T')[0]);
    }

    // Set assigned engineer ID
    if (bk.assignedEngineer) {
      setAssignedEngineerId(typeof bk.assignedEngineer === 'object' ? bk.assignedEngineer._id : bk.assignedEngineer);
    } else {
      setAssignedEngineerId('');
    }
  };

  const handleUpdateBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBooking) return;
    
    setUpdating(true);
    try {
      const response = await fetch(`/api/admin/bookings/${selectedBooking._id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status,
          scheduledDate,
          assignedEngineerId,
          adminNotes
        })
      });
      const json = await response.json();

      if (json.success) {
        alert('Booking successfully updated!');
        
        // Refresh local bookings list with updated values
        setBookings((prev) => 
          prev.map((b) => (b._id === selectedBooking._id ? json.data : b))
        );
        setSelectedBooking(json.data);
      } else {
        alert('Update failed: ' + json.error);
      }
    } catch (err: any) {
      console.error('Error updating booking:', err);
      alert('Error: ' + err.message);
    } finally {
      setUpdating(false);
    }
  };

  const filteredBookings = bookings.filter(
    (b) => filter === 'all' || b.status === filter
  );

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-amber-500" />
      </div>
    );
  }

  const filters = [
    { value: 'all', label: 'All Bookings' },
    { value: 'pending', label: 'Pending Approval' },
    { value: 'scheduled', label: 'Scheduled Visits' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed sites' }
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="border-b border-zinc-900 pb-5">
        <h2 className="text-2xl font-extrabold text-white">Manage Bookings</h2>
        <p className="text-xs text-gray-400 mt-1">Review plot sizes, approve visit requests, and assign engineers</p>
      </div>

      {/* Booking Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-4">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
              filter === f.value
                ? 'bg-amber-500 text-black shadow-md'
                : 'bg-zinc-900 text-gray-400 hover:bg-zinc-850 hover:text-white border border-zinc-800'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-16 border border-zinc-900 bg-zinc-900/10 rounded-2xl">
          <AlertCircle className="mx-auto h-12 w-12 text-zinc-700 mb-3" />
          <h3 className="text-lg font-bold text-white">No Bookings Yet</h3>
          <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto">
            Bookings will appear here once customers place requests on the website. Use the database seeding tool on the Overview dashboard to load test bookings.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Bookings List Grid */}
          <div className="lg:col-span-5 space-y-3 max-h-[70vh] overflow-y-auto pr-2">
            {filteredBookings.map((bk) => {
              const isSelected = selectedBooking?._id === bk._id;
              return (
                <button
                  key={bk._id}
                  onClick={() => selectBookingItem(bk)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex flex-col justify-between gap-3 ${
                    isSelected
                      ? 'border-amber-500 bg-amber-500/5 shadow-md shadow-amber-500/5'
                      : 'border-zinc-900 bg-zinc-900/20 hover:bg-zinc-900/40 hover:border-zinc-850'
                  }`}
                >
                  <div className="flex justify-between items-start w-full">
                    <div>
                      <h4 className="text-sm font-bold text-white">{bk.client.name}</h4>
                      <p className="text-xs text-gray-400 mt-0.5">{bk.serviceDetails.serviceType}</p>
                    </div>
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider border ${
                      bk.status === 'pending'
                        ? 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                        : bk.status === 'completed'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                    }`}>
                      {bk.status}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-gray-500 w-full pt-1 border-t border-zinc-900/40">
                    <span>Visit preferred: {new Date(bk.siteVisit.preferredDate).toLocaleDateString()}</span>
                    <span className={bk.siteVisit.paymentStatus === 'paid' ? 'text-emerald-500 font-semibold' : 'text-rose-500'}>
                      {bk.siteVisit.paymentStatus === 'paid' ? '₹1200 Paid' : 'Unpaid'}
                    </span>
                  </div>
                </button>
              );
            })}

            {filteredBookings.length === 0 && (
              <p className="text-center py-6 text-xs text-gray-500">No bookings match the selected filter tab.</p>
            )}
          </div>

          {/* Right: Booking Inspector Panel */}
          {selectedBooking ? (
            <div className="lg:col-span-7 rounded-2xl border border-zinc-900 bg-zinc-900/15 p-6 space-y-6">
              
              {/* Card Title */}
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Booking Inspector</h3>
                <p className="text-[10px] text-gray-500 mt-0.5 font-mono">Reference: {selectedBooking._id}</p>
              </div>

              {/* Client Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-4 rounded-xl bg-zinc-950/60 border border-zinc-900 text-sm">
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-amber-500 uppercase tracking-wider mb-2">Customer Details</h4>
                  <div className="flex items-center gap-2 text-white">
                    <User className="h-4 w-4 text-zinc-500" />
                    <span>{selectedBooking.client.name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <Phone className="h-4 w-4 text-zinc-500" />
                    <a href={`tel:${selectedBooking.client.mobile}`} className="hover:text-amber-500">{selectedBooking.client.mobile}</a>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Mail className="h-4 w-4 text-zinc-500" />
                    <span>{selectedBooking.client.email}</span>
                  </div>
                  <div className="flex items-start gap-2 text-gray-400">
                    <MapPin className="h-4 w-4 text-zinc-500 shrink-0 mt-0.5" />
                    <span>{selectedBooking.client.address}</span>
                  </div>
                </div>

                <div className="space-y-2 border-t md:border-t-0 md:border-l border-zinc-900 pt-4 md:pt-0 md:pl-5">
                  <h4 className="text-xs font-bold text-amber-500 uppercase tracking-wider mb-2">Service Details</h4>
                  <p className="text-xs text-gray-400">Type: <span className="text-white font-bold">{selectedBooking.serviceDetails.serviceType}</span></p>
                  <p className="text-xs text-gray-400">Scale: <span className="text-white font-bold">{selectedBooking.serviceDetails.plotSize} sq.ft</span> ({selectedBooking.serviceDetails.propertyType})</p>
                  <p className="text-xs text-gray-400">Estimated Budget: <span className="text-white font-bold">{selectedBooking.serviceDetails.budget}</span></p>
                  {selectedBooking.serviceDetails.description && (
                    <div className="mt-2 pt-2 border-t border-zinc-900/60">
                      <p className="text-xs text-gray-400 italic">"{selectedBooking.serviceDetails.description}"</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Status Update Form */}
              <form onSubmit={handleUpdateBooking} className="space-y-4 pt-2 border-t border-zinc-900/60">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Update Booking State</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Status Dropdown */}
                  <div>
                    <label className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">Set Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="w-full rounded-lg border border-zinc-850 bg-zinc-900/20 py-2.5 px-3 text-sm text-white focus:outline-none focus:border-amber-500"
                    >
                      <option value="pending">Pending Approval</option>
                      <option value="approved">Approved</option>
                      <option value="scheduled">Scheduled Visit</option>
                      <option value="in_progress">Construction In-Progress</option>
                      <option value="completed">Completed & Handed Over</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>

                  {/* Scheduled Date */}
                  <div>
                    <label className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">Scheduled Visit Date</label>
                    <input
                      type="date"
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      className="w-full rounded-lg border border-zinc-850 bg-zinc-900/20 py-2.5 px-3 text-sm text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                {/* Assign Engineer */}
                <div>
                  <label className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">Assign Inspection Engineer</label>
                  <select
                    value={assignedEngineerId}
                    onChange={(e) => setAssignedEngineerId(e.target.value)}
                    className="w-full rounded-lg border border-zinc-850 bg-zinc-900/20 py-2.5 px-3 text-sm text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="">-- No Engineer Assigned --</option>
                    {employees.map((emp) => (
                      <option key={emp._id} value={emp._id}>
                        {emp.name} ({emp.role.replace('_', ' ')})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Admin Notes */}
                <div>
                  <label className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">Admin & Progress Notes (Visible to Client)</label>
                  <textarea
                    rows={3}
                    placeholder="Enter inspection feedback, design progress milestones, and work statuses..."
                    value={adminNotes}
                    onChange={(e) => setAdminNotes(e.target.value)}
                    className="w-full rounded-lg border border-zinc-850 bg-zinc-900/20 py-2.5 px-3 text-sm text-white focus:outline-none focus:border-amber-500 resize-none"
                  />
                </div>

                {/* Submit Action */}
                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    disabled={updating}
                    className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-bold text-black hover:bg-amber-600 transition-colors shadow-lg disabled:opacity-50"
                  >
                    {updating ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Updating Database...</span>
                      </>
                    ) : (
                      <>
                        <BookmarkCheck className="h-4.5 w-4.5" />
                        <span>Save Booking Changes</span>
                      </>
                    )}
                  </button>
                </div>

              </form>

            </div>
          ) : (
            <div className="lg:col-span-7 text-center py-16 border border-zinc-900 bg-zinc-900/10 rounded-2xl">
              <UserCheck className="mx-auto h-12 w-12 text-zinc-700 mb-3" />
              <h3 className="text-lg font-bold text-white">Review Portal</h3>
              <p className="text-xs text-gray-400 mt-1 max-w-xs mx-auto">
                Select a client booking from the left list grid to inspect details and assign project workflows.
              </p>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
