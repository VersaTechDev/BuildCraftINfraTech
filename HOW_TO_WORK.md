# AR Buildcraft Infra Tech - Developer's Guide (How to Work)

This guide outlines the step-by-step workflow to setup, develop, test, and deploy the AR Buildcraft project. Follow these phases sequentially.

---

## Phase 1: Environment & Initialization

### 1. Initialize Next.js Project
To set up a clean, non-interactive Next.js project with Tailwind CSS, TypeScript, and App Router in the root directory:
```bash
# Check setup options
npx -y create-next-app@latest --help

# Create the project with correct defaults
npx -y create-next-app@latest ./ --ts --tailwind --eslint --app --src-dir false --import-alias "@/*"
```

### 2. Install Project Dependencies
Run the following commands to install packages for database connection, forms, charts, styling, payments, and utilities:
```bash
npm install mongoose lucide-react framer-motion recharts react-hook-form @hookform/resolvers zod
npm install next-auth @auth/core axios cloudinary nodemailer razorpay twilio
npm install -D @types/nodemailer @types/mongoose
```

### 3. Setup Environment Variables (`.env.local`)
Create a `.env.local` file in the project root with the following variables:
```env
# Database
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/ar_buildcraft?retryWrites=true&w=majority

# Authentication
NEXTAUTH_SECRET=your_nextauth_jwt_secret_key
NEXTAUTH_URL=http://localhost:3000
ADMIN_EMAIL=admin@arbuildcraft.in
ADMIN_PASSWORD_HASH=your_secure_hashed_password

# Image Upload (Cloudinary)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Payment Gateway (Razorpay)
RAZORPAY_KEY_ID=rzp_test_xxxxxx
RAZORPAY_KEY_SECRET=xxxxxx

# Notifications
TWILIO_ACCOUNT_SID=ACxxxxxx
TWILIO_AUTH_TOKEN=xxxxxx
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
EMAIL_SERVER_HOST=smtp.gmail.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=your_email@gmail.com
EMAIL_SERVER_PASSWORD=your_app_password
EMAIL_FROM=noreply@arbuildcraft.in
```

---

## Phase 2: Core Infrastructure & Models

1. Create a `lib/` directory and add `mongodb.ts` for Mongoose connection pooling.
2. Create `models/` folder and add:
   - `Booking.ts`
   - `Project.ts`
   - `Employee.ts`

---

## Phase 3: Backend API Integration

1. **Client Booking APIs**:
   - `POST /api/bookings`: Parse form data, write pending booking, call Razorpay to generate order ID, return payment session parameters.
   - `POST /api/bookings/verify-payment`: Verify Razorpay signature, mark booking as paid, send alert notification to admin.
2. **Admin Panel APIs**:
   - `/api/admin/bookings`: Fetch and update bookings (with NextAuth middleware verification).
   - `/api/admin/dashboard-stats`: Aggregate stats and return monthly bookings & revenue data.

---

## Phase 4: Frontend Development & Forms

1. **Services pages**: Create detailed service cards highlighting Architectural Design, Construction, plumbing/electrical, etc.
2. **Multi-Step Form**: Implement 4 steps in `/book/page.tsx`:
   - Step 1: Select Service type.
   - Step 2: Input site specifications (plot size, budget, details) & upload site image.
   - Step 3: Choose preferred inspection date & enter contact info.
   - Step 4: Checkout preview + Razorpay integration.
3. **Client Tracker**: Create public page `/track/page.tsx` where users check details by mobile/booking id.

---

## Phase 5: Admin Panel UI

1. **Dashboard Graphs**: Incorporate Recharts charts:
   - Bar Chart for Monthly Bookings.
   - Area/Line Chart for Revenue Overview.
2. **Bookings Table**: Filter entries by status. Add an "Assign Engineer" dropdown and a date picker to schedule site visits.
3. **CMS Portfolio Manager**: Grid with a form to upload images directly to Cloudinary and save details to MongoDB.

---

## Phase 6: Verification & Testing

1. Run standard Dev server:
   ```bash
   npm run dev
   ```
2. Validate responsive layouts using mobile views.
3. Execute build script to ensure there are no compilation errors:
   ```bash
   npm run build
   ```
