import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Project from '@/models/Project';
import Booking from '@/models/Booking';
import Employee from '@/models/Employee';

export async function GET() {
  try {
    await dbConnect();

    // 1. Seed Employees if none exist
    const employeeCount = await Employee.countDocuments();
    let seededEmployees = [];
    if (employeeCount === 0) {
      seededEmployees = await Employee.insertMany([
        {
          name: 'Er. Vikrant Singh',
          email: 'vikrant@arbuildcraft.in',
          mobile: '9876543211',
          role: 'engineer',
          status: 'active',
        },
        {
          name: 'Sanjeev Kumar',
          email: 'sanjeev@arbuildcraft.in',
          mobile: '9876543212',
          role: 'interior_designer',
          status: 'active',
        },
        {
          name: 'Ramesh Pathak',
          email: 'ramesh@arbuildcraft.in',
          mobile: '9876543213',
          role: 'plumber',
          status: 'active',
        },
      ]);
      console.log('Employees seeded successfully!');
    } else {
      seededEmployees = await Employee.find();
    }

    // 2. Seed Projects if none exist
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      await Project.insertMany([
        {
          title: 'Modern 3BHK Residential Villa',
          description: 'A premium 3-bedroom duplex residential house featuring modern elevation designs, modular kitchen, and smart automation in Patna.',
          category: 'completed',
          location: 'Danapur, Patna, Bihar',
          images: [
            'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
          ],
          featured: true,
        },
        {
          title: 'Commercial Complex & Retail Arcade',
          description: 'Structural development and finishing work for a multi-story commercial market complex with basement parking.',
          category: 'ongoing',
          location: 'Kankarbagh, Patna, Bihar',
          images: [
            'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80'
          ],
          featured: true,
        },
        {
          title: 'Ultra-Modern Duplex 3D Rendering',
          description: '3D architectural front elevation model showing glass facades, wooden accents, and ambient outdoor landscape layout.',
          category: '3d_design',
          location: 'Gaya, Bihar',
          images: [
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
          ],
          featured: false,
        },
        {
          title: 'Premium Apartment Complex Finishing',
          description: 'Interior design, electrical work, plumbing, and wall finishing for a luxury residential apartment society.',
          category: 'completed',
          location: 'Muzaffarpur, Bihar',
          images: [
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
          ],
          featured: true,
        }
      ]);
      console.log('Projects seeded successfully!');
    }

    // 3. Seed Bookings if none exist
    const bookingCount = await Booking.countDocuments();
    if (bookingCount === 0 && seededEmployees.length > 0) {
      await Booking.insertMany([
        {
          client: {
            name: 'Rajesh Kumar',
            mobile: '9876543210',
            email: 'rajesh@gmail.com',
            address: 'Ashiana Nagar, Patna, Bihar',
          },
          serviceDetails: {
            serviceType: 'Architectural Design',
            propertyType: 'Residential',
            plotSize: 1500,
            budget: '₹25L - ₹35L',
            description: 'Require a 2-story building plan with architectural drawings and vastu-compliant layout.',
          },
          siteVisit: {
            preferredDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2), // 2 days from now
            charge: 1200,
            paymentStatus: 'paid',
            razorpayOrderId: 'order_seed_001',
            razorpayPaymentId: 'pay_seed_001',
          },
          status: 'pending',
        },
        {
          client: {
            name: 'Amit Singh',
            mobile: '9988776655',
            email: 'amit@yahoo.com',
            address: 'Mithanpura, Muzaffarpur, Bihar',
          },
          serviceDetails: {
            serviceType: 'Building Construction',
            propertyType: 'Residential',
            plotSize: 2400,
            budget: '₹50L - ₹70L',
            description: 'Looking to start core frame structure construction. Plot is cleared.',
          },
          siteVisit: {
            preferredDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3), // 3 days from now
            scheduledDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3),
            charge: 1200,
            paymentStatus: 'paid',
            razorpayOrderId: 'order_seed_002',
            razorpayPaymentId: 'pay_seed_002',
          },
          status: 'scheduled',
          assignedEngineer: seededEmployees[0]._id, // Er. Vikrant
          adminNotes: 'Assigned Senior Engineer Vikrant for structural layout inspection.',
        },
        {
          client: {
            name: 'Priya Sharma',
            mobile: '7766554433',
            email: 'priya@gmail.com',
            address: 'AP Colony, Gaya, Bihar',
          },
          serviceDetails: {
            serviceType: 'Interior Design',
            propertyType: 'Commercial',
            plotSize: 800,
            budget: '₹10L - ₹15L',
            description: 'Boutique showroom interior styling, light fittings, and cabinet woodwork.',
          },
          siteVisit: {
            preferredDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4), // 4 days ago
            scheduledDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4),
            charge: 1200,
            paymentStatus: 'paid',
            razorpayOrderId: 'order_seed_003',
            razorpayPaymentId: 'pay_seed_003',
          },
          status: 'in_progress',
          assignedEngineer: seededEmployees[1]._id, // Sanjeev (Interior Designer)
          adminNotes: 'Visit completed, quotation accepted, design layouts under review by client.',
        },
      ]);
      console.log('Bookings seeded successfully!');
    }

    return NextResponse.json({
      success: true,
      message: 'Database seeded successfully with projects, employees, and bookings.',
    });
  } catch (error: any) {
    console.error('Seeding error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Server Error' },
      { status: 500 }
    );
  }
}
