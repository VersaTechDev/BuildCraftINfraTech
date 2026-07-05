'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Paintbrush, 
  Building, 
  Hammer, 
  Wrench, 
  Zap, 
  RefreshCw, 
  Compass, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  Loader2, 
  CreditCard,
  Calendar,
  User,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SERVICES = [
  { name: 'Architectural Design', icon: Paintbrush, desc: 'Planning, 2D blueprints, and 3D elevations.' },
  { name: 'Building Construction', icon: Building, desc: 'Complete civil and concrete frame structure construction.' },
  { name: 'Interior Design', icon: Hammer, desc: 'Modular kitchens, wardrobes, false ceiling styling.' },
  { name: 'Plumbing Work', icon: Wrench, desc: 'Concealed pipeline routing and toilet fittings.' },
  { name: 'Electrical Work', icon: Zap, desc: 'Safe internal wiring and distribution board setup.' },
  { name: 'Renovation & Remodeling', icon: RefreshCw, desc: 'Structural alteration, tiling, and repairs.' },
  { name: 'Real Estate Consultation', icon: Compass, desc: 'Feasibility analysis and land valuation.' }
];

export default function BookingWizard() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);

  // Form States
  const [selectedService, setSelectedService] = useState('');
  const [propertyType, setPropertyType] = useState('Residential');
  const [plotSize, setPlotSize] = useState('');
  const [budget, setBudget] = useState('₹10L - ₹20L');
  const [siteDescription, setSiteDescription] = useState('');
  const [siteImageUrl, setSiteImageUrl] = useState(''); // Holds Cloudinary/Unsplash mockup URLs
  
  const [clientName, setClientName] = useState('');
  const [clientMobile, setClientMobile] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientAddress, setClientAddress] = useState('');
  const [preferredDate, setPreferredDate] = useState('');

  // Status screens
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [newBookingId, setNewBookingId] = useState('');

  // Dynamically load Razorpay SDK script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => setRazorpayLoaded(true);
    script.onerror = () => console.warn('Failed to load Razorpay SDK. Falling back to sandbox simulator.');
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleNext = () => {
    // Basic step validation
    if (step === 1 && !selectedService) {
      alert('Please select a service to proceed.');
      return;
    }
    if (step === 2) {
      if (!plotSize || isNaN(Number(plotSize)) || Number(plotSize) <= 0) {
        alert('Please enter a valid plot size in sq.ft.');
        return;
      }
    }
    if (step === 3) {
      if (!clientName || !clientMobile || !clientEmail || !clientAddress || !preferredDate) {
        alert('Please fill out all contact and date fields.');
        return;
      }
      if (!clientMobile.match(/^\d{10}$/)) {
        alert('Please enter a valid 10-digit mobile number.');
        return;
      }
    }
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  // Submit booking & trigger payment
  const handleBookingSubmit = async (simulate = false) => {
    setLoading(true);
    try {
      const bookingPayload = {
        client: {
          name: clientName,
          mobile: clientMobile,
          email: clientEmail,
          address: clientAddress
        },
        serviceDetails: {
          serviceType: selectedService,
          propertyType,
          plotSize: Number(plotSize),
          budget,
          siteImages: siteImageUrl ? [siteImageUrl] : [],
          description: siteDescription
        },
        siteVisit: {
          preferredDate: new Date(preferredDate)
        }
      };

      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingPayload)
      });
      const resData = await response.json();

      if (!resData.success) {
        throw new Error(resData.error || 'Failed to submit booking');
      }

      const { bookingId, razorpayOrderId, amount, keyId } = resData.data;
      setNewBookingId(bookingId);

      if (simulate || !razorpayLoaded) {
        // Run sandbox simulation (mock signature verification call)
        console.log('Simulating Razorpay payment flow...');
        const verifyRes = await fetch('/api/bookings/verify-payment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            bookingId,
            razorpayOrderId,
            razorpayPaymentId: 'pay_mock_' + Math.random().toString(36).substring(2, 9),
            razorpaySignature: 'sig_mock_verified'
          })
        });
        const verifyData = await verifyRes.json();

        if (verifyData.success) {
          setBookingSuccess(true);
        } else {
          alert('Verification simulator failed: ' + verifyData.error);
        }
      } else {
        // Run live Razorpay Checkout dialog
        const options = {
          key: keyId,
          amount: amount * 100,
          currency: 'INR',
          name: 'AR Buildcraft Infra Tech',
          description: `Site Visit: ${selectedService}`,
          order_id: razorpayOrderId,
          prefill: {
            name: clientName,
            email: clientEmail,
            contact: clientMobile
          },
          theme: {
            color: '#f59e0b'
          },
          handler: async function (response: any) {
            setLoading(true);
            try {
              const verifyRes = await fetch('/api/bookings/verify-payment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  bookingId,
                  razorpayOrderId: response.razorpay_order_id,
                  razorpayPaymentId: response.razorpay_payment_id,
                  razorpaySignature: response.razorpay_signature
                })
              });
              const verifyData = await verifyRes.json();
              if (verifyData.success) {
                setBookingSuccess(true);
              } else {
                alert('Signature verification failed! Please contact support.');
              }
            } catch (err) {
              console.error('Signature verification call failed:', err);
            } finally {
              setLoading(false);
            }
          },
          modal: {
            ondismiss: function () {
              setLoading(false);
              alert('Payment process was cancelled. Complete the payment to confirm your booking.');
            }
          }
        };

        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      }
    } catch (error: any) {
      console.error(error);
      alert('Error during booking: ' + error.message);
    } finally {
      if (!bookingSuccess) {
        setLoading(false);
      }
    }
  };

  if (bookingSuccess) {
    return (
      <div className="flex flex-col items-center justify-center py-24 px-4 bg-zinc-950 text-center">
        <div className="max-w-md w-full p-8 border border-zinc-900 bg-zinc-900/40 rounded-2xl space-y-6">
          <div className="mx-auto h-16 w-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center shadow-lg">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h2 className="text-2xl font-extrabold text-white">Booking Confirmed!</h2>
          <p className="text-sm text-gray-400 leading-relaxed">
            Your ₹1200 site visit payment was processed successfully. Our admin and engineering team will review the specifications and update your booking status shortly.
          </p>
          <div className="bg-zinc-950 p-4 rounded-xl text-left border border-zinc-850">
            <p className="text-xs text-gray-500 uppercase font-semibold">Booking Reference ID</p>
            <p className="text-sm font-bold text-amber-500 select-all font-mono mt-0.5">{newBookingId}</p>
            
            <p className="text-xs text-gray-500 uppercase font-semibold mt-3">Scheduled Date</p>
            <p className="text-sm font-bold text-gray-300 mt-0.5">{new Date(preferredDate).toLocaleDateString()}</p>
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => router.push(`/track?id=${newBookingId}`)}
              className="w-full rounded-lg bg-amber-500 py-3 text-sm font-bold text-black hover:bg-amber-600 transition-colors shadow-lg"
            >
              Track Project Progress
            </button>
            <button
              onClick={() => router.push('/')}
              className="w-full rounded-lg border border-zinc-800 bg-transparent py-3 text-sm font-bold text-gray-400 hover:text-white hover:border-zinc-700 transition-colors"
            >
              Back to Homepage
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full py-16 px-4 sm:px-6 lg:px-8 bg-zinc-950">
      <div className="mx-auto max-w-xl w-full">
        {/* Step Indicator Header */}
        <div className="mb-10 flex items-center justify-between border-b border-zinc-900 pb-5">
          <div>
            <h1 className="text-2xl font-extrabold text-white">Book Site Visit</h1>
            <p className="text-xs text-gray-400 mt-1">₹1200 Consultation & Site Inspection Charge</p>
          </div>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`h-2 w-8 rounded-full transition-all duration-350 ${
                  s === step
                    ? 'bg-amber-500 w-12'
                    : s < step
                    ? 'bg-amber-500/40'
                    : 'bg-zinc-850'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Form Sections */}
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-6"
            >
              <div>
                <label className="text-sm font-bold text-white uppercase tracking-wider block mb-3">
                  Step 1: Select Service Type
                </label>
                <div className="grid grid-cols-1 gap-3">
                  {SERVICES.map((srv) => {
                    const Icon = srv.icon;
                    const isSelected = selectedService === srv.name;
                    return (
                      <button
                        key={srv.name}
                        onClick={() => setSelectedService(srv.name)}
                        type="button"
                        className={`flex items-start text-left p-4 rounded-xl border transition-all ${
                          isSelected
                            ? 'border-amber-500 bg-amber-500/5 shadow-md shadow-amber-500/5'
                            : 'border-zinc-850 bg-zinc-900/20 hover:bg-zinc-900/40 hover:border-zinc-800'
                        }`}
                      >
                        <div className={`flex h-10 w-10 items-center justify-center rounded-lg mr-4 ${
                          isSelected ? 'bg-amber-500 text-black' : 'bg-zinc-800 text-gray-400'
                        }`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">{srv.name}</p>
                          <p className="text-xs text-gray-400 mt-1 leading-relaxed">{srv.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-5"
            >
              <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-2">Step 2: Project Specifications</h2>
              
              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-2">Property Type</label>
                <div className="grid grid-cols-2 gap-4">
                  {['Residential', 'Commercial'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setPropertyType(type)}
                      className={`py-3 text-sm font-semibold rounded-lg border text-center transition-all ${
                        propertyType === type
                          ? 'border-amber-500 bg-amber-500/5 text-amber-500'
                          : 'border-zinc-850 bg-zinc-900/20 text-gray-400 hover:bg-zinc-900/40'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-2">Plot Size (in sq.ft)</label>
                <input
                  type="number"
                  placeholder="e.g. 1500"
                  value={plotSize}
                  onChange={(e) => setPlotSize(e.target.value)}
                  className="w-full rounded-lg border border-zinc-850 bg-zinc-900/20 py-3 px-4 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-2">Approx Budget Range</label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full rounded-lg border border-zinc-850 bg-zinc-900/20 py-3 px-4 text-sm text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="₹5L - ₹10L">₹5L - ₹10L</option>
                  <option value="₹10L - ₹20L">₹10L - ₹20L</option>
                  <option value="₹20L - ₹40L">₹20L - ₹40L</option>
                  <option value="₹40L - ₹70L">₹40L - ₹70L</option>
                  <option value="₹70L+">₹70L+</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-2">Mock Site Photo URL (Optional)</label>
                <input
                  type="text"
                  placeholder="Paste site photo URL or leave empty"
                  value={siteImageUrl}
                  onChange={(e) => setSiteImageUrl(e.target.value)}
                  className="w-full rounded-lg border border-zinc-850 bg-zinc-900/20 py-3 px-4 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-2">Project Brief Description</label>
                <textarea
                  rows={3}
                  placeholder="Describe your design or construction requirement here..."
                  value={siteDescription}
                  onChange={(e) => setSiteDescription(e.target.value)}
                  className="w-full rounded-lg border border-zinc-850 bg-zinc-900/20 py-3 px-4 text-sm text-white focus:outline-none focus:border-amber-500 resize-none"
                />
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-4"
            >
              <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-2">Step 3: Contact & Visit Date</h2>
              
              <div className="space-y-4">
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-500" />
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full rounded-lg border border-zinc-850 bg-zinc-900/20 py-3 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="relative">
                  <Phone className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-500" />
                  <input
                    type="text"
                    maxLength={10}
                    placeholder="10-digit Mobile Number"
                    value={clientMobile}
                    onChange={(e) => setClientMobile(e.target.value)}
                    className="w-full rounded-lg border border-zinc-850 bg-zinc-900/20 py-3 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-500" />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    className="w-full rounded-lg border border-zinc-850 bg-zinc-900/20 py-3 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="relative">
                  <MapPin className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-500" />
                  <input
                    type="text"
                    placeholder="Full Site Address (in Bihar)"
                    value={clientAddress}
                    onChange={(e) => setClientAddress(e.target.value)}
                    className="w-full rounded-lg border border-zinc-850 bg-zinc-900/20 py-3 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="relative">
                  <Calendar className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-500" />
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-lg border border-zinc-850 bg-zinc-900/20 py-3 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-6"
            >
              <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-2">Step 4: Review Booking Summary</h2>
              
              <div className="rounded-xl border border-zinc-850 bg-zinc-900/20 p-5 space-y-4">
                <div className="flex justify-between border-b border-zinc-800/60 pb-3">
                  <p className="text-xs text-gray-500 uppercase font-semibold">Service Selected</p>
                  <p className="text-sm font-bold text-amber-500">{selectedService}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 border-b border-zinc-800/60 pb-3">
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-semibold">Plot Size</p>
                    <p className="text-sm font-bold text-white mt-0.5">{plotSize} sq.ft</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-semibold">Property Type</p>
                    <p className="text-sm font-bold text-white mt-0.5">{propertyType}</p>
                  </div>
                </div>

                <div className="flex justify-between border-b border-zinc-800/60 pb-3">
                  <p className="text-xs text-gray-500 uppercase font-semibold">Preferred visit Date</p>
                  <p className="text-sm font-bold text-white">{new Date(preferredDate).toLocaleDateString()}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-gray-500 uppercase font-semibold">Client Details</p>
                  <p className="text-sm font-bold text-gray-200">{clientName}</p>
                  <p className="text-xs text-gray-400">{clientMobile} | {clientEmail}</p>
                  <p className="text-xs text-gray-400">{clientAddress}</p>
                </div>
              </div>

              {/* Cost Summary */}
              <div className="rounded-xl border border-dashed border-amber-500/30 bg-amber-500/5 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded bg-amber-500 text-black shadow">
                    <CreditCard className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-amber-500 uppercase font-semibold">Site visit Consultation</p>
                    <p className="text-lg font-extrabold text-white">₹1200</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-zinc-500 font-semibold uppercase block">Tax Inclusive</span>
                  <span className="text-xs text-emerald-500 font-bold">100% Refundable *</span>
                </div>
              </div>
              <p className="text-[10px] text-zinc-500 leading-relaxed">
                * Note: The ₹1200 site visit charge is fully adjusted/deducted from your final design or construction project bill once the work contract is signed.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Buttons Nav */}
        <div className="mt-8 flex gap-4 pt-4 border-t border-zinc-900">
          {step > 1 && (
            <button
              onClick={handleBack}
              disabled={loading}
              className="flex items-center justify-center rounded-lg border border-zinc-800 bg-transparent py-3.5 px-4 text-sm font-bold text-gray-400 hover:text-white hover:border-zinc-700 transition-colors"
            >
              <ChevronLeft className="h-5 w-5 mr-1" />
              <span>Back</span>
            </button>
          )}

          {step < 4 ? (
            <button
              onClick={handleNext}
              className="flex-grow flex items-center justify-center rounded-lg bg-amber-500 py-3.5 px-6 text-sm font-bold text-black hover:bg-amber-600 transition-colors shadow-lg"
            >
              <span>Continue</span>
              <ChevronRight className="h-5 w-5 ml-1" />
            </button>
          ) : (
            <div className="flex-grow flex flex-col gap-2">
              <button
                onClick={() => handleBookingSubmit(false)}
                disabled={loading}
                className="w-full flex items-center justify-center rounded-lg bg-amber-500 py-3.5 px-6 text-sm font-bold text-black hover:bg-amber-600 transition-colors shadow-lg disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin mr-2" />
                    <span>Processing Payment...</span>
                  </>
                ) : (
                  <>
                    <CreditCard className="h-5 w-5 mr-2" />
                    <span>Pay ₹1200 via Razorpay</span>
                  </>
                )}
              </button>

              {/* Developer Bypass Sandbox Simulator */}
              <button
                type="button"
                onClick={() => handleBookingSubmit(true)}
                disabled={loading}
                className="w-full py-2.5 rounded-lg border border-dashed border-zinc-850 hover:border-zinc-700 bg-zinc-900/20 text-xs font-semibold text-gray-500 hover:text-amber-500 transition-colors disabled:opacity-50"
              >
                Simulate Sandbox Payment (Verify Flows Offline)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
