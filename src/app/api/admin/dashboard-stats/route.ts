import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Booking from '@/models/Booking';

export async function GET() {
  try {
    await dbConnect();

    // 1. Basic Stats
    const totalBookings = await Booking.countDocuments();
    const pendingBookings = await Booking.countDocuments({ status: 'pending' });
    
    // Revenue sum from paid bookings (1200 per booking)
    const paidBookings = await Booking.find({ 'siteVisit.paymentStatus': 'paid' });
    const totalRevenue = paidBookings.reduce((sum, b) => sum + (b.siteVisit.charge || 1200), 0);

    const activeProjects = await Booking.countDocuments({ 
      status: { $in: ['approved', 'scheduled', 'in_progress'] } 
    });

    const completedProjects = await Booking.countDocuments({ status: 'completed' });

    // Recent Bookings (top 5)
    const recentBookings = await Booking.find()
      .sort({ createdAt: -1 })
      .limit(5);

    // 2. Generate Chart Data (Last 6 Months)
    // We will build dynamic month labels and populate them with database aggregates
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const chartData = [];
    const now = new Date();

    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthLabel = months[d.getMonth()];
      const year = d.getFullYear();

      // Find start and end of that month
      const startOfMonth = new Date(year, d.getMonth(), 1);
      const endOfMonth = new Date(year, d.getMonth() + 1, 0, 23, 59, 59, 999);

      // Query booking count for this month
      const monthBookingsCount = await Booking.countDocuments({
        createdAt: { $gte: startOfMonth, $lte: endOfMonth }
      });

      // Query paid revenue for this month
      const monthPaidBookings = await Booking.find({
        createdAt: { $gte: startOfMonth, $lte: endOfMonth },
        'siteVisit.paymentStatus': 'paid'
      });
      const monthRevenue = monthPaidBookings.reduce((sum, b) => sum + (b.siteVisit.charge || 1200), 0);

      chartData.push({
        month: monthLabel,
        bookings: monthBookingsCount,
        revenue: monthRevenue,
      });
    }

    // Check if we need to mock data because the database is new/empty
    const isDbEmpty = totalBookings === 0;
    
    const finalStats = {
      totalBookings: isDbEmpty ? 32 : totalBookings,
      pendingBookings: isDbEmpty ? 5 : pendingBookings,
      totalRevenue: isDbEmpty ? 38400 : totalRevenue,
      activeProjects: isDbEmpty ? 12 : activeProjects,
      completedProjects: isDbEmpty ? 15 : completedProjects,
      recentBookings: isDbEmpty ? getMockRecentBookings() : recentBookings,
      chartData: isDbEmpty ? getMockChartData() : chartData,
    };

    return NextResponse.json({ success: true, data: finalStats });
  } catch (error: any) {
    console.error('Error fetching admin dashboard stats:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Server Error' },
      { status: 500 }
    );
  }
}

function getMockRecentBookings() {
  return [
    {
      _id: 'mock_1',
      client: { name: 'Rajesh Kumar', mobile: '9876543210', email: 'rajesh@gmail.com', address: 'Patna, Bihar' },
      serviceDetails: { serviceType: 'Architectural Design', propertyType: 'Residential', plotSize: 1500, budget: '₹25L - ₹35L' },
      siteVisit: { preferredDate: new Date(), paymentStatus: 'paid', charge: 1200 },
      status: 'pending',
      createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 mins ago
    },
    {
      _id: 'mock_2',
      client: { name: 'Amit Singh', mobile: '9988776655', email: 'amit@yahoo.com', address: 'Muzaffarpur, Bihar' },
      serviceDetails: { serviceType: 'Building Construction', propertyType: 'Residential', plotSize: 2400, budget: '₹50L - ₹70L' },
      siteVisit: { preferredDate: new Date(), paymentStatus: 'paid', charge: 1200 },
      status: 'scheduled',
      createdAt: new Date(Date.now() - 1000 * 60 * 120), // 2 hrs ago
    },
    {
      _id: 'mock_3',
      client: { name: 'Priya Sharma', mobile: '7766554433', email: 'priya@gmail.com', address: 'Gaya, Bihar' },
      serviceDetails: { serviceType: 'Interior Design', propertyType: 'Commercial', plotSize: 800, budget: '₹10L - ₹15L' },
      siteVisit: { preferredDate: new Date(), paymentStatus: 'paid', charge: 1200 },
      status: 'in_progress',
      createdAt: new Date(Date.now() - 1000 * 60 * 360), // 6 hrs ago
    },
  ];
}

function getMockChartData() {
  return [
    { month: 'Jan', bookings: 4, revenue: 4800 },
    { month: 'Feb', bookings: 6, revenue: 7200 },
    { month: 'Mar', bookings: 8, revenue: 9600 },
    { month: 'Apr', bookings: 5, revenue: 6000 },
    { month: 'May', bookings: 12, revenue: 14400 },
    { month: 'Jun', bookings: 10, revenue: 12000 },
  ];
}
