# AR Buildcraft Infra Tech - Implementation Plan

This document details the architecture, database design, API design, frontend page structure, and features for the AR Buildcraft Infra Tech website, online booking, and admin management system.

---

## 1. Tech Stack Overview

- **Frontend & Backend**: Next.js (App Router) - Provides server-side rendering (SSR), static site generation (SSG) for SEO, and API routes in a unified codebase.
- **Styling**: Tailwind CSS - Responsive and clean styling matching the premium design requirements.
- **Animations**: Framer Motion - Smooth hover effects, service card transitions, and progress bar animations.
- **Database**: MongoDB & Mongoose - For flexible, document-based storage of bookings, projects, services, and users.
- **State Management / Forms**: React Hook Form + Zod (validation) for the 4-step booking wizard.
- **Authentication**: NextAuth.js (or Clerk) - Secure credentials/role-based login for Admin and Employee access.
- **Payment Gateway**: Razorpay - Integrated for the ₹1,200 site visit charge (India standard).
- **File Storage**: Cloudinary - For uploading and serving optimized project showcase images and client site photos.
- **Notifications**: Twilio (WhatsApp API) & Nodemailer (Email notifications).

---

## 2. Database Schema Design (MongoDB / Mongoose)

```mermaid
erDiagram
    ADMIN ||--o{ BOOKING : manages
    CLIENT ||--o{ BOOKING : places
    BOOKING ||--|| PAYMENT : triggers
    BOOKING ||--|| SERVICE : requests
    PROJECT ||--o{ TESTIMONIAL : receives
```

### 2.1. Booking Schema (`models/Booking.js`)
```javascript
const BookingSchema = new mongoose.Schema({
  client: {
    name: { type: String, required: true },
    mobile: { type: String, required: true },
    email: { type: String, required: true },
    address: { type: String, required: true },
  },
  serviceDetails: {
    serviceType: { type: String, required: true }, // e.g., 'Architectural Design', 'Building Construction'
    propertyType: { type: String, required: true }, // e.g., 'Residential', 'Commercial'
    plotSize: { type: Number, required: true }, // in sq.ft
    budget: { type: String, required: true }, // budget range
    siteImages: [{ type: String }], // Cloudinary URLs
    description: { type: String }
  },
  siteVisit: {
    preferredDate: { type: Date, required: true },
    scheduledDate: { type: Date }, // Set by admin on approval
    charge: { type: Number, default: 1200 },
    paymentStatus: { type: String, enum: ['unpaid', 'paid'], default: 'unpaid' },
    razorpayOrderId: { type: String },
    razorpayPaymentId: { type: String }
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'scheduled', 'in_progress', 'completed'],
    default: 'pending'
  },
  assignedEngineer: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee' },
  adminNotes: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});
```

### 2.2. Project Showcase Schema (`models/Project.js`)
```javascript
const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, enum: ['ongoing', 'completed', '3d_design'], required: true },
  location: { type: String, required: true }, // e.g., 'Patna, Bihar'
  images: [{ type: String, required: true }], // Cloudinary URLs
  videoUrl: { type: String }, // YouTube/Vimeo/Cloudinary video link
  beforeAfter: {
    beforeImage: { type: String },
    afterImage: { type: String }
  },
  featured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});
```

### 2.3. Employee Schema (`models/Employee.js`)
```javascript
const EmployeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobile: { type: String, required: true },
  role: { type: String, enum: ['engineer', 'plumber', 'electrician', 'interior_designer'], required: true },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  assignedBookings: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Booking' }]
});
```

---

## 3. API Route Design

### 3.1. Client / Public Routes
- `POST /api/bookings`: Submits a new booking (starts as `pending`, generates Razorpay order).
- `POST /api/bookings/verify-payment`: Validates Razorpay signature and updates booking payment status to `paid`.
- `GET /api/bookings/track?id=<booking_id>`: Retrieves booking status & progress updates for client dashboard.
- `GET /api/projects`: Fetches featured and listed projects for the Showcase gallery.
- `GET /api/services`: Returns list of services with descriptions and starting base prices.

### 3.2. Admin / Protected Routes (Require Admin Auth Session)
- `GET /api/admin/dashboard-stats`: Retrieves overall counts, revenue overview, booking stats for Recharts.
- `GET /api/admin/bookings`: Fetches paginated bookings list with filtering (pending, active, completed).
- `PATCH /api/admin/bookings/[id]`: Updates booking status, schedules visit date, assigns engineers, triggers notification.
- `POST /api/admin/projects`: Creates a new project in the CMS.
- `DELETE /api/admin/projects/[id]`: Deletes a project.
- `GET /api/admin/employees`: Manages employee database and assignments.

---

## 4. Frontend Page Structure

```
app/
├── (public)/
│   ├── page.tsx                 # Landing Page (Hero, Services, About Us, Reviews, CTA)
│   ├── services/
│   │   └── page.tsx             # Detail pages for all 7 construction services
│   ├── projects/
│   │   └── page.tsx             # Filterable Project Showcase (Ongoing/Completed/3D)
│   ├── book/
│   │   └── page.tsx             # 4-Step Booking Multi-Step Wizard
│   ├── track/
│   │   └── page.tsx             # Client Tracking Dashboard
│   └── contact/
│       └── page.tsx             # Contact details, Map, Live Chat link
├── admin/
│   ├── layout.tsx               # Admin sidebar & header
│   ├── login/
│   │   └── page.tsx             # Secure Admin Login
│   ├── dashboard/
│   │   └── page.tsx             # Revenue & Bookings graphs, Stats summary
│   ├── bookings/
│   │   └── page.tsx             # Booking Management Table (Approve, Schedule)
│   └── projects/
│       └── page.tsx             # Project CMS (Add/Edit portfolio, upload images)
```

---

## 5. Core Workflows

### 5.1. The "Client Submits -> Admin Approves" Workflow
1. **Client Submission**: Client fills the 4-step wizard at `/book`.
   - **Step 1 (Service)**: Selects Architectural, Construction, Plumbing, etc.
   - **Step 2 (Details)**: Enters property type, plot size, budget, and uploads site photo. (Site photos are uploaded directly to Cloudinary via frontend widget).
   - **Step 3 (Schedule & Client)**: Enters name, phone, email, and preferred site visit date.
   - **Step 4 (Payment)**: Pays the ₹1,200 site visit charge via Razorpay Checkout popup.
2. **Database Save**: On payment success, the booking is saved to MongoDB with `status: "pending"` and `siteVisit.paymentStatus: "paid"`.
3. **Notification**: WhatsApp & Email are triggered to Admin notifying them of a new booking.
4. **Admin Review**: Admin logs in, clicks on the booking in the table, reviews the details, assigns an Engineer, and selects the confirmed date.
5. **Admin Approval**: Admin clicks "Approve". Status changes to `approved` / `scheduled` in MongoDB.
6. **Client Notification**: System automatically sends a WhatsApp message (Twilio) and Email to the client confirming the scheduled site visit date and name of the assigned engineer.

### 5.2. Project Tracking Dashboard
- Clients access `/track` and input their **Booking ID** or **Mobile Number**.
- They see an interactive progress tracker:
  1. **Booking Confirmed** (Completed on Payment)
  2. **Site Visit Scheduled** (Completed on Admin Approval)
  3. **Design & Planning** (Updated by assigned engineer/admin)
  4. **Construction In-Progress** (Progress photos uploaded by Admin)
  5. **Completed & Handed Over**

---

## 6. Premium & SEO Features

- **SEO Metadata**: Using Next.js Metadata API to define title, description, and keywords for Bihar construction queries.
- **Cost Estimator Tool**: A simple public calculator where users slide plot size and choose material quality to get a rough construction estimate.
- **Image Optimization**: Using `<Image>` from `next/image` to serve WebP images from Cloudinary with shimmer skeletons.
