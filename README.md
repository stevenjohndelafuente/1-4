# BAUExpress — Integrated student store and staff portal

This package combines the supplied BAUExpress frontend with an Express API and PostgreSQL database. The original HTML/CSS and product images are preserved under `public/` and served by the backend at the same origin.

## Features

### Student portal
- Student registration (student number, name, email, campus, college and password)
- Student login and authenticated sessions (JWT)
- Live product catalog and variant/size prices from PostgreSQL
- Cart and server-side checkout; prices and stock are verified by the server
- Unique order number and printable PDF order slip
- Upload of JPG/PNG/WebP cashier-stamped slip
- Order history and order status tracking

### Staff portal
- Staff-only login and role-protected endpoints
- Dashboard counts
- View uploaded payment-slip images and verify/reject them with remarks
- Move verified orders to preparation, ready for claim, or completed
- Ready-for-claim email notification (SMTP configuration required)
- Add, edit, and archive products

## Requirements

- Docker Desktop (recommended), or Node.js 20+ and PostgreSQL 15+

## Quick start with Docker

1. Extract the project ZIP.
2. Open a terminal in the extracted `bauexpress-backend` folder.
3. Copy `.env.example` to `.env`.
4. Edit `.env` and set a unique `JWT_SECRET` (at least 32 characters), a staff email, and a staff password of at least 12 characters. Change the example password before use.
5. Run:

   ```bash
   docker compose up --build
   ```

6. Open <http://localhost:4000>.
7. Student catalog: <http://localhost:4000/all%20items.html>
8. Staff login: <http://localhost:4000/staff%20bau%20log%20in.html>

The compose setup starts PostgreSQL, applies the Prisma schema, seeds the initial catalog and creates the configured staff account. The staff login identifier is the staff email configured in `.env`.

Stop the application with `Ctrl+C`; use `docker compose down` to stop containers. Database data persists in the `bauexpress_pgdata` Docker volume. To erase the local test database completely, use `docker compose down -v` (this permanently deletes the local database volume).

## Run without Docker

1. Install Node.js 20+ and PostgreSQL.
2. Create a PostgreSQL database named `bauexpress_db`.
3. Copy `.env.example` to `.env` and set `DATABASE_URL` to your local PostgreSQL connection string.
4. Set `JWT_SECRET`, `SEED_STAFF_EMAIL`, and `SEED_STAFF_PASSWORD`.
5. From this folder, run:

   ```bash
   npm install
   npx prisma generate
   npx prisma db push
   npm run prisma:seed
   npm run dev
   ```

6. Visit <http://localhost:4000>.

## Test flow

1. Register a student using a test student number and email.
2. Log in as the student.
3. Open the catalog, choose a product/size, add it to the cart, and proceed to checkout.
4. The server creates an order and the page displays its printable slip. Use **Print order slip** to open/download the server-generated PDF.
5. Upload a test JPG/PNG/WebP image as the stamped slip. The order should move to `PAYMENT_SUBMITTED`.
6. Log out and sign in through the staff login page using the staff email/password from `.env`.
7. In the staff dashboard, open the slip image and confirm or reject it.
8. For a verified payment, move the order to `PREPARING`, then `READY_FOR_CLAIM`. If SMTP is configured, the student receives the ready-for-claim email; otherwise the email content is logged in the server terminal.
9. Student logs back in and sees the updated order status.

## API overview

All API routes are prefixed with `/api`.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/health` | Public | API health |
| POST | `/auth/register` | Public | Register student |
| POST | `/auth/login` | Public | Student/staff login |
| GET | `/auth/me` | Authenticated | Current account |
| GET | `/products` | Public | Active catalog |
| POST/PATCH/DELETE | `/products` and `/products/:id` | Staff | Create/update/archive product |
| POST | `/orders/checkout` | Student | Create order |
| GET | `/orders/mine` | Student | Own orders |
| GET | `/orders/:id` | Student | Own order details |
| GET | `/orders/:id/slip.pdf` | Student | Generate PDF slip |
| POST | `/orders/:id/payment-slip` | Student | Upload stamped slip (`paymentSlip` multipart field) |
| GET | `/staff/dashboard` | Staff | Dashboard statistics |
| GET | `/staff/orders` | Staff | All orders |
| PATCH | `/staff/orders/:id/status` | Staff | Update order status |
| GET | `/staff/payment-slips` | Staff | Pending payment slips |
| GET | `/staff/payment-slips/:id/image` | Staff | View uploaded image |
| PATCH | `/staff/payment-slips/:id/review` | Staff | Verify/reject slip |

Send authenticated requests with `Authorization: Bearer <token>`.

## Configuration

- `DATABASE_URL`: PostgreSQL connection string
- `JWT_SECRET`: random secret, minimum 32 characters
- `SEED_STAFF_EMAIL` / `SEED_STAFF_PASSWORD`: initial staff account
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`: optional email delivery
- `MAX_UPLOAD_MB`: payment slip upload size limit
- `UPLOAD_DIR`: payment slip storage directory

Without SMTP configuration, transactional email messages are logged to the server console. Configure a real university-approved SMTP account before production use.

## Important deployment notes

- This is a local test/development setup, not a production deployment. Change all sample credentials and secrets.
- Staff accounts are provisioned through the seed environment variables; do not expose staff registration publicly.
- Uploaded payment slips are stored on the server filesystem in `uploads/`. Use durable private object storage and backups for production.
- The app does not connect to a real cashier/payment gateway. Cashier payment is physically made by the student and the uploaded stamped slip is reviewed by authorized staff.
- Stock is reserved at checkout. The current project does not yet run an automatic scheduled cancellation for unpaid orders; staff should review unpaid orders or implement a scheduled expiry policy before production.
- Configure SMTP and verify the university's approved email sender before sending real student notifications.
- Have the university validate the order-slip wording, claim location, retention policy, privacy notice, and payment-verification process before launch.
