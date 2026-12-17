# FitZone — Product Requirements Document (PRD)

**Project Name:** FitZone  
**Product Type:** Full-Stack Gym Membership Management Website  
**Version:** 1.0  
**Status:** Initial Draft  
**Date:** December 16, 2026

---

# 1. Project Overview

## 1.1 Introduction

FitZone is a modern, responsive gym membership website that allows users to explore gym facilities, create accounts, purchase gym memberships online, and manage their membership status through a personalized dashboard.

The platform will provide an admin dashboard for gym administrators to manage users, membership plans, payments, and gym operations.

The application will use the MERN stack, with Razorpay integrated as the payment gateway.

## 1.2 Project Objectives

- Create a professional and premium gym website.
- Allow users to register and authenticate securely.
- Provide three membership plans: Monthly, Half-Yearly, and Yearly.
- Enable online membership purchases using Razorpay.
- Automatically activate memberships after successful payment verification.
- Allow users to track membership validity and expiry.
- Provide an admin panel to manage gym operations.
- Build a scalable and maintainable application architecture.

## 1.3 Target Audience

- Individuals looking to join a gym.
- Existing gym members.
- Gym administrators and staff.

---

# 2. Technology Stack

## 2.1 Frontend

- React.js
- Vite
- TypeScript
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React

## 2.2 Backend

- Node.js
- Express.js
- TypeScript
- REST API architecture
- Mongoose ODM
- JWT authentication
- bcrypt password hashing
- Zod validation

## 2.3 Database

- MongoDB Atlas

## 2.4 Payment Gateway

- Razorpay
- Razorpay Checkout
- Razorpay Order API
- Razorpay Signature Verification
- Razorpay Webhooks

## 2.5 Development Tools

- Google Stitch — UI/UX Design
- Google Antigravity — AI Coding Agent
- Git and GitHub — Version Control
- Postman — API Testing

---

# 3. User Roles

The application will support two authenticated roles (`user` and `admin`) plus unauthenticated Guest visitors.

## 3.1 Guest User

A guest user is not authenticated.

Permissions:
- View the homepage.
- Explore gym facilities.
- View membership plans.
- View gym information.
- Register an account.
- Login to an existing account.

Restrictions:
- Cannot purchase memberships.
- Cannot access the user dashboard.
- Cannot view payment history.

## 3.2 Registered User

A registered user is authenticated.

Permissions:
- Access the user dashboard.
- Purchase membership plans.
- View active membership.
- View membership start and expiry dates.
- View payment history.
- Manage profile.
- Renew or purchase another membership according to membership rules.

## 3.3 Admin User

The admin is responsible for gym operations.

Permissions:
- Access the admin dashboard.
- View all registered users.
- View active and expired memberships.
- Manage membership plans.
- View payment records.
- View revenue analytics.
- Activate or deactivate user accounts.
- Process payment refunds via Razorpay.
- Manage gym information (Future enhancement; static in initial MVP).

Admin access must be protected by backend role-based authorization.

---

# 4. Functional Requirements

## 4.1 Homepage

The homepage will provide an introduction to FitZone.

### Features

- Responsive navigation bar.
- FitZone logo and branding.
- Hero section.
- Gym photography.
- Call-to-action buttons.
- Gym facilities section.
- Trainers section.
- Membership plans preview.
- Testimonials.
- Dedicated Contact section with a contact form.
- Footer.

### Navigation

- Home
- Membership
- About Us
- Contact
- Login
- Sign Up

### Hero Section

Headline:

"BUILD YOUR STRONGER SELF"

Subheadline:

"Push your limits. Transform your body. Become the strongest version of yourself at FitZone."

CTA buttons:
- Join FitZone
- Explore Memberships

---

## 4.2 User Authentication

### Signup

Users can create an account using:

- Full Name
- Email Address
- Phone Number
- Password
- Confirm Password

Requirements:
- All required fields must be validated.
- Email must be unique.
- Password must meet security requirements.
- Passwords must be hashed using bcrypt.
- User role must default to `user`.
- Users must not be allowed to select the admin role during registration.
- Initial admin accounts are provisioned exclusively via an idempotent CLI seed script (`npm run seed:admin`) reading credentials from environment variables.

### Login

Users can log in using:

- Email Address
- Password

Requirements:
- Verify credentials securely.
- Generate a JWT access token.
- Store the token in an `HttpOnly` cookie (`SameSite=Lax`, `Secure` in production) using Vite proxy in local development and same-site custom domains in production, with CORS `credentials: true`.
- Redirect authenticated users to their dashboard.
- Return appropriate errors for invalid credentials.

### Logout

- Clear the authentication cookie.
- Invalidate the active session according to the authentication strategy.
- Redirect the user to the homepage.

### Forgot Password

Future enhancement:
- Email-based password reset.
- Secure reset token.
- Token expiration.

---

# 5. Membership Management

## 5.1 Membership Plans

FitZone will provide three membership plans.

| Plan | Duration | Example Price |
|---|---|---:|
| Monthly | 1 Month | ₹999 |
| Half-Yearly (Most Popular) | 6 Months | ₹4,999 |
| Annual (Yearly) | 12 Months | ₹8,999 |

Prices are tentative and configurable by the admin.

## 5.2 Membership Features

Each membership plan should include:

- Plan Name
- Duration in Months
- Price
- Description
- Features
- Active/Inactive Status

## 5.3 Membership Purchase Flow

1. User logs into the application.
2. User opens the Membership page.
3. User selects a membership plan.
4. Backend validates the selected active plan.
5. Backend creates a pending Membership, a created Payment record, and a Razorpay order (`POST /payments/create-order`).
6. Frontend opens Razorpay Checkout.
7. User completes payment.
8. Backend verifies payment signature.
9. Backend confirms payment status.
10. Membership is activated.
11. Membership information is saved in MongoDB.
12. User is redirected to the dashboard.

## 5.4 Membership Status

Membership status:

- Pending
- Active
- Expired
- Cancelled

## 5.5 Membership Validity

Membership validity will be calculated on the backend.

Example:

- Start Date: January 1
- Duration: 1 Month
- Expiry Date: February 1

For a six-month membership:
- Start Date: January 1
- Expiry Date: July 1

For a yearly membership:
- Start Date: January 1
- Expiry Date: January 1 of the following year

Membership is valid while the current date is before its expiry date.

Use calendar-month arithmetic rather than assuming every month contains 30 days.

## 5.6 Membership Renewal

- Users can view their current membership.
- Users can purchase another membership.
- If a membership is still active, the renewal policy should be configurable.
- The default policy will be to extend the existing expiry date when a renewal is purchased before expiry.
- If the membership has expired, a new membership starts from the successful activation date.

---

# 6. Razorpay Payment Integration

## 6.1 Payment Requirements

- Use Razorpay Checkout.
- Use Razorpay Test Mode during development.
- Create orders from the backend.
- Store Razorpay Order ID.
- Store Razorpay Payment ID.
- Verify Razorpay payment signature on the backend.
- Verify payment amount and currency.
- Activate membership only after payment verification.
- Handle failed and cancelled payments.
- Maintain payment history.

## 6.2 Payment Status

- Created
- Pending
- Paid
- Failed
- Refunded

## 6.3 Payment Security

- Razorpay Secret Key must never be exposed to the frontend.
- Payment verification must happen on the backend.
- Webhook signatures must be verified.
- Payment processing must be idempotent.
- A payment must not activate multiple memberships.
- Frontend success callbacks must not be trusted as proof of payment.

## 6.4 Payment History

Users can view:

- Membership Plan
- Amount Paid
- Payment Date
- Payment Status
- Razorpay Payment ID

---

# 7. User Dashboard

The user dashboard should display:

## 7.1 Overview

- Welcome message.
- User profile information.
- Membership status.
- Current membership plan.
- Membership start date.
- Membership expiry date.
- Remaining days.
- Purchase or renewal CTA.

## 7.2 Membership Card

Display a membership card with:

- FitZone branding.
- Member Name.
- Membership Plan.
- Membership Status.
- Start Date.
- Expiry Date.

## 7.3 Payment History

Display all payment transactions in a table.

## 7.4 Profile Management

Users can:
- View profile (email is read-only in MVP).
- Update name.
- Update phone number.
- Change password (dedicated Change Password flow).

Email change functionality can be added later with verification.

---

# 8. Admin Dashboard

## 8.1 Dashboard Analytics

Display:
- Total Registered Users.
- Active Members.
- Expired Members.
- Total Successful Revenue.
- Recent Payments.

Revenue calculations must include only successful payments and account for refunds.

## 8.2 User Management

Admin can:
- View all users.
- Search users by name or email.
- View user details.
- View membership status.
- Deactivate accounts.

## 8.3 Membership Management

Admin can:
- Create membership plans.
- Update membership plans.
- Change membership prices.
- Enable or disable membership plans.
- View members associated with plans.

Changes in plan pricing must not retroactively change already purchased membership prices.

## 8.4 Payment Management

Admin can:
- View payment history.
- Search payment records.
- Filter payments by status.
- View payment details.
- Initiate full refunds via Razorpay.

Refunds must be handled through a secure backend process calling the Razorpay Refunds API (and synced via `refund.processed` webhook). Confirmed refunds must update payment status to `Refunded` and update the associated membership status to `Cancelled` (excluding refunded amounts from net revenue).

---

# 9. UI/UX Requirements

## 9.1 Design System

Design inspiration:
Premium modern athletic club aesthetic, aligned with [fitzone_design_system.md](design-perference/stitch_fitzone_gym_platform/fitzone_design_system.md) and the Google Stitch UI designs.

Color Palette:

| Token | Hex | Usage |
|---|---|---|
| `surface` | `#0E0E11` | Primary page background |
| `surface-container-low` | `#16161A` | Cards, sidebars, auth split panel, input backgrounds |
| `surface-container` | `#1E1E24` | Interactive cards, table headers, hover surfaces |
| `surface-container-high` | `#282830` | Elevated hover states, chart bars |
| `outline-variant` | `#303034` | Hairline borders and dividers |
| `neon-lime` (`primary`) | `#B6FF3B` | Primary CTAs, active highlights, focus rings |
| `on-neon-lime` (`on-primary`) | `#121F00` | Text/icons on neon lime |
| `secondary` | `#C7F086` | Primary button hover state |
| `on-surface` | `#F3EFF5` | Primary text |
| `on-surface-variant` | `#ACAAB0` | Secondary text, labels, placeholders |
| `success` | `#95DA03` | Positive status indicators (`#223600` container / `#D4FF92` text) |
| `warning` | `#F59E0B` | Expiring/pending indicators (`#3D2800` container / `#FDE68A` text) |
| `error` | `#FF897D` | Error/failed indicators (`#690005` container / `#FFDAD6` text) |

Typography & Icons:

- **Headings / Display:** `Red Hat Display` (700/800)
- **Body & UI Controls:** `Commissioner` (400/500/600/700)
- **Monospace / IDs:** `Source Code Pro` (500/600) with `tabular-nums` for prices, dates, and metrics
- **Icons:** `Lucide React` (matching the Google Stitch visual language)

## 9.2 Design Principles

- Premium fitness aesthetic.
- Minimal and modern layout.
- Strong typography.
- High-quality gym images.
- Consistent spacing.
- Reusable components.
- Responsive design.
- Accessible forms and buttons.
- Clear loading and error states.

## 9.3 Responsive Requirements

The website must support:

- Desktop
- Tablet
- Mobile

All pages should be usable on smaller screens.

---

# 10. Database Design

MongoDB Atlas will be used.

## 10.1 User Collection

Fields:

- `_id`
- `name`
- `email`
- `phone`
- `password`
- `role`
- `isActive`
- `memberCode`
- `createdAt`
- `updatedAt`

## 10.2 MembershipPlan Collection

Fields:

- `_id`
- `name`
- `durationMonths`
- `price`
- `description`
- `features`
- `isPopular`
- `displayOrder`
- `isActive`
- `createdAt`
- `updatedAt`

## 10.3 Membership Collection

Fields:

- `_id`
- `userId`
- `planId`
- `planName`
- `durationMonths`
- `amount`
- `startDate`
- `expiryDate`
- `status`
- `paymentId`
- `cancelledAt`
- `createdAt`
- `updatedAt`

The purchased plan name, duration, and price should be stored as a snapshot.

## 10.4 Payment Collection

Fields:

- `_id`
- `userId`
- `membershipId`
- `razorpayOrderId`
- `razorpayPaymentId`
- `razorpaySignature`
- `amount`
- `currency`
- `status`
- `paymentMethod`
- `paidAt`
- `refundedAt`
- `razorpayRefundId`
- `failureReason`
- `createdAt`
- `updatedAt`

Payment records must maintain unique identifiers (`razorpayOrderId` unique, `razorpayPaymentId` unique sparse) to prevent duplicate processing. Amounts are stored in INR and converted to integer paise (`amount * 100`) at the Razorpay API boundary.

---

# 11. API Requirements

Base URL:

`/api/v1`

## 11.1 Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/signup` | Register user |
| POST | `/auth/login` | Login user |
| POST | `/auth/logout` | Logout user |
| GET | `/auth/me` | Get current user |
| PATCH | `/auth/profile` | Update profile (name, phone) |
| PATCH | `/auth/change-password` | Change account password |

## 11.2 Membership Plan APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/plans` | Get active plans |
| GET | `/plans/:id` | Get plan details |
| GET | `/admin/plans` | Get all plans (active and inactive) |
| POST | `/admin/plans` | Create plan |
| PATCH | `/admin/plans/:id` | Update plan (including re-enable/disable) |
| DELETE | `/admin/plans/:id` | Disable plan |

## 11.3 Membership APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/memberships/my` | Get user memberships |
| GET | `/memberships/history` | Get membership history |
| GET | `/memberships/:id` | Get membership details |

*(Note: Declare `/memberships/my` and `/memberships/history` before `/memberships/:id` in Express routing.)*

## 11.4 Payment APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/payments/create-order` | Validate plan, create pending Membership & Payment, and create Razorpay order |
| POST | `/payments/verify` | Verify payment signature and activate membership |
| POST | `/payments/webhook` | Process Razorpay webhook (raw body verification) |
| GET | `/payments/my` | Get payment history |

## 11.5 Admin APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/admin/dashboard` | Dashboard analytics |
| GET | `/admin/users` | Get all users (with search & pagination) |
| GET | `/admin/users/:id` | Get user details and memberships |
| GET | `/admin/memberships` | Get all memberships |
| GET | `/admin/payments` | Get all payments (with search & status filter) |
| PATCH | `/admin/users/:id/status` | Update user active/deactivated status |
| POST | `/admin/payments/:id/refund` | Initiate Razorpay refund and update statuses |

## 11.6 Public Contact API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/contact` | Submit contact inquiry from homepage contact form |

All admin APIs must require admin authorization.

---

# 12. Non-Functional Requirements

## 12.1 Security

- Secure password hashing.
- JWT-based authentication.
- `HttpOnly` cookies (`SameSite=Lax`, `Secure` in production) with same-site custom domain deployment and Vite proxy in local development.
- HTTPS in production.
- Role-based access control and DB `isActive` verification on protected requests.
- Idempotent admin bootstrap (`npm run seed:admin`) via environment variables; public admin registration disabled.
- Input validation.
- Rate limiting.
- CORS configuration.
- Secure environment variables.
- Payment signature verification.
- Protection against duplicate payment processing.

## 12.2 Performance

- Optimized images.
- Pagination for large lists.
- Efficient database queries.
- Reusable frontend components.
- Lazy loading where appropriate.

## 12.3 Reliability

- Proper error handling.
- Centralized error middleware.
- Payment transaction consistency.
- Webhook retry handling.
- Idempotent payment processing.

## 12.4 Maintainability

- Modular backend architecture.
- Reusable frontend components.
- TypeScript for type safety.
- Consistent naming conventions.
- Separation of controllers, services, models, and routes.

---

# 13. Suggested Project Structure

```text
fitzone/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── context/
│   │   ├── routes/
│   │   ├── types/
│   │   └── utils/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── middlewares/
│   │   ├── validators/
│   │   ├── utils/
│   │   ├── types/
│   │   └── app.ts
│   ├── server.ts
│   └── package.json
│
├── .gitignore
└── README.md
```

---

# 14. Development Phases

## Phase 1 — UI/UX Design

Tool: Google Stitch

Deliverables:
- Homepage.
- Membership page.
- Signup page.
- Login page.
- User dashboard.
- Admin dashboard.

## Phase 2 — Frontend Development

Tool: Antigravity

Deliverables:
- React application.
- Responsive layouts.
- Reusable components.
- Routing.
- Form validation.

## Phase 3 — Backend Development

Deliverables:
- Express server.
- MongoDB Atlas connection.
- User authentication.
- API architecture.
- Membership APIs.
- Admin APIs.

## Phase 4 — Payment Integration

Deliverables:
- Razorpay integration.
- Order creation.
- Payment verification.
- Webhook handling.
- Membership activation.

## Phase 5 — Testing

Deliverables:
- Authentication testing.
- Membership testing.
- Payment testing.
- Admin authorization testing.
- Responsive UI testing.

## Phase 6 — Deployment

Suggested platforms (using same-site custom domains for cookie authentication):
- Frontend: Vercel
- Backend: Render or AWS
- Database: MongoDB Atlas

---

# 15. Acceptance Criteria

The project will be considered complete when:

1. Users can register and log in securely.
2. Users can explore all membership plans.
3. Users can purchase a membership through Razorpay.
4. Membership is activated only after verified payment.
5. Membership validity is calculated correctly.
6. Users can view membership details in their dashboard.
7. Users can view payment history.
8. Admin can manage users and membership plans.
9. Admin can view payment records and revenue analytics.
10. Unauthorized users cannot access protected routes.
11. Non-admin users cannot access admin APIs.
12. The website is responsive across desktop and mobile.
13. Payment failures do not activate memberships.
14. Duplicate webhook events do not create duplicate memberships.

---

# 16. Future Enhancements

The following features are outside the initial MVP:

- QR Code-based gym check-in.
- Trainer appointment booking.
- Workout tracking.
- Diet plans.
- Attendance management.
- Email notifications.
- WhatsApp membership reminders.
- Coupon codes.
- Referral system.
- Multiple gym branches.
- Dynamic gym information management.
- Mobile application.

---

# 17. MVP Scope

The initial MVP will include:

- Public gym website (including Trainers and Contact form sections).
- User authentication.
- Three membership plans.
- Razorpay payment integration (including admin-initiated refunds).
- Membership activation and expiry.
- User dashboard.
- Payment history.
- Admin dashboard.
- Membership, payment, and user management.

**Final Product Goal:**

Build FitZone as a secure, responsive, full-stack gym membership platform that allows users to purchase and manage gym memberships online while providing administrators with complete control over membership operations.
