# VILLAGE MART — Phase 1.3 Connected Website

**Tagline:** Apne Gaon Ki Apni Dukaan

This is a mobile-first Next.js website for the first Village Mart release. The customer storefront, OTP sign-in, seller application, seller workspace and admin seller-approval screen are connected to the PostgreSQL/Prisma API.

## Included in this phase

- Customer storefront loads products from `GET /api/products` (approved sellers only).
- Mobile OTP sign-in and sign-out using HTTP-only session cookies.
- Development OTP is returned by the API only when `NODE_ENV` is not `production`.
- Customer checkout posts orders to the database; the API checks seller ownership and stock in a transaction.
- Customer seller application form.
- Admin seller review; approving a seller now also changes the account role to `SELLER`.
- Seller order status updates and product creation through protected APIs.
- Responsive customer, seller and admin views.

## Requirements

- Node.js 18.17 or later
- PostgreSQL 14 or later
- npm

## Local setup

1. Create a PostgreSQL database named `village_mart`.
2. Copy `.env.example` to `.env` and set a real database URL and a random `AUTH_SECRET` (at least 32 characters).
3. Set `ADMIN_PHONE` to your own valid Indian mobile number and `ADMIN_NAME` to the owner name. Do not publish the `.env` file.
4. Install and initialize:

```bash
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run db:seed
npm run dev
```

5. Open `http://localhost:3000`.

Generate a secret with:

```bash
openssl rand -base64 32
```

## First admin login (development only)

- Use the `ADMIN_PHONE` configured before `npm run db:seed`.
- Request OTP from the website.
- In local development, the OTP appears in the on-screen success message because no SMS provider is connected yet.
- Enter that OTP to sign in as the seeded admin.

## Main API routes

| Method | Route | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/request-otp` | Public (development only) | Generate test OTP |
| POST | `/api/auth/verify-otp` | Public | Verify OTP and create session |
| GET | `/api/auth/me` | Session optional | Current user |
| POST | `/api/auth/logout` | Session optional | Clear session |
| POST | `/api/seller/apply` | Customer | Submit seller application |
| GET | `/api/admin/sellers` | Admin | Review seller applications |
| PATCH | `/api/admin/sellers/:id/approve` | Admin | Approve, reject or suspend seller |
| GET | `/api/products` | Public | Browse approved seller products |
| POST | `/api/products` | Approved seller | Create product |
| GET | `/api/seller/products` | Approved seller | List own products |
| POST / GET | `/api/orders` | Customer / Seller / Admin (role-scoped) | Place or list orders |
| PATCH | `/api/orders/:id/status` | Seller / Admin | Update order status |

## Important limitations — not production-ready

- **SMS is not integrated.** Development OTP is displayed locally. Production OTP endpoint deliberately refuses login until a real SMS provider is implemented and tested.
- **Payments are not integrated.** No money is collected; delivery fee is currently zero.
- **Serviceability rules are incomplete.** PIN code and village are stored on orders and seller records, but an admin-managed service-area / delivery-fee engine is not yet implemented.
- **Delivery partner app, maps, live tracking, push notifications, commission settlement, refunds, analytics and multi-village admin tools are not included yet.**
- **Pharmacy sales are disabled.** Do not list or sell medicines until pharmacy licence checks, pharmacist prescription review, restricted-medicine controls, batch/expiry tracking and audit workflows are implemented and legally reviewed.
- Before launch, complete rate limiting, CSRF/origin protection, audit logging, monitoring, backups, payment reconciliation and an independent security review.

Do not accept real customer payments or represent an order as paid until the payment provider is integrated and verified.
