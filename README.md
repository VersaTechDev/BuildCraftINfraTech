# AR Buildcraft Infra Tech

AR Buildcraft Infra Tech is a premium, modern web application and management system for architectural design, residential & commercial construction, and custom interior styling services operating in Bihar, India.

The platform provides an end-to-end booking and tracking flow for clients, alongside a data-driven, protected Admin Dashboard to manage engineers, bookings, and showcase galleries.

---

## 🚀 Key Features

### Client Portal
* **Dynamic Landing Page**: Modern visual design showcasing the service portfolio, real-time client reviews, and premium animations (powered by Framer Motion).
* **Interactive Cost Estimator**: Slides/inputs for plot size, floors, and construction quality to instantly estimate total layout, material, and finishing cost.
* **4-Step Booking Wizard**: 
  1. *Service Selection* (Architectural Design, Construction, Interior styling, plumbing, electrical, etc.)
  2. *Project Specifications* (Plot size in sq.ft., budget range, site brief description, mock image upload)
  3. *Schedule & Details* (Preferred inspection date, address in Bihar, contact info)
  4. *Razorpay Payment Gate*: Secure checkout for the ₹1,200 refundable site visit charge.
* **Client Status Tracker**: Real-time progress bar (Booking -> Visit Scheduled -> Designing -> Construction -> Handover) queried via Booking ID or Mobile number.

### Administration Panel
* **Visual Dashboard**: Financial and volume analytics displaying monthly bookings (Recharts Bar Chart) and paid revenue trends (Recharts Area Chart).
* **Bookings Management**: Fully filterable bookings ledger. Admins can schedule dates, add notes, and assign local engineers to projects.
* **Database Seeder**: Dev utility to mock initial database state (Employees, Bookings, Projects) instantly.
* **CMS Showcase Manager**: Admin forms to upload project photos to Cloudinary and catalog ongoing/completed works.

---

## 🛠️ Technology Stack

* **Frontend Framework**: Next.js 16.2.9 (App Router)
* **User Interface**: React 19, Tailwind CSS, Lucide React (Icons), Framer Motion (Animations)
* **Database & ORM**: MongoDB Atlas, Mongoose
* **Payment Gateway**: Razorpay Checkout SDK
* **Charts**: Recharts
* **State & Forms**: React Hook Form, Zod validation
* **Environment Configuration**: Next.js Environments (`.env.local`)

---

## 📂 Project Structure

```text
BuildCraftInfraTech/
├── src/
│   ├── app/
│   │   ├── (public)/          # Landing, services, projects, book, track pages
│   │   ├── admin/             # Login, Dashboard, Booking logs, Portfolio CMS
│   │   ├── api/               # API route handlers (admin, bookings, seed)
│   │   ├── globals.css        # Global Tailwind styling
│   │   └── layout.tsx         # Main HTML layout wrapper
│   ├── components/            # Reusable UI components (Navbar, Footer)
│   ├── lib/                   # Utility helpers (MongoDB connection pool)
│   └── models/                # Mongoose Schemas (Booking, Project, Employee)
├── public/                    # Static image assets & branding
├── .env.example               # Config template file
├── tsconfig.json              # TypeScript compilation rules
└── package.json               # Dependencies & build scripts
```

---

## 🔧 Getting Started & Installation

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/your-username/BuildCraftInfraTech.git
cd BuildCraftInfraTech
npm install
```

### 2. Configure Environment
Create a `.env.local` file in the root directory (use `.env.example` as a template):
```env
MONGODB_URI=your_mongodb_connection_string
NEXTAUTH_SECRET=your_jwt_secret_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the client-facing application.

### 4. Seed Initial Data
To populate the database with mock bookings, engineers, and portfolio projects:
1. Access the Admin login page (`/admin/login`).
2. Log in using the default pre-filled developer credentials.
3. Click the **"Seed Initial Database"** button in the dashboard header.

---

## 📦 Build for Production

Compile and optimize the project for deployment:
```bash
npm run build
npm run start
```
