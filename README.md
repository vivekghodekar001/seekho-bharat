# SEEKHO BHARAT

Production Next.js app for SEEKHO BHARAT courses.

## What is real in this codebase
- Public catalog shows only Home, Courses, Login/Register. Student Portal and Admin are not shown in public navigation.
- Student access is through `/dashboard` after login. Admin access is through `/admin` only for ADMIN role users.
- Email/password auth uses bcrypt password hashes and signed HTTP-only session cookies.
- Google login uses OAuth authorization-code flow and requires `GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET`.
- Payments use Razorpay Orders + server-side signature verification + webhook verification. Enrollment is created only after verified payment.
- Admin panel reads/writes the database: course fee/publish changes, students, enrollments, orders and revenue.

## Required Vercel environment variables
Copy `.env.example` into Vercel Project Settings → Environment Variables.
- `DATABASE_URL`: PostgreSQL connection string.
- `AUTH_SECRET`: long random secret.
- `NEXT_PUBLIC_APP_URL`: production URL, e.g. `https://seekho-bharat.vercel.app`.
- `ADMIN_EMAIL` / `ADMIN_PASSWORD`: first admin bootstrap credentials.
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`: Google OAuth web client. Redirect URI: `${NEXT_PUBLIC_APP_URL}/api/auth/google/callback`.
- `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` / `RAZORPAY_WEBHOOK_SECRET`: Razorpay keys. Webhook URL: `${NEXT_PUBLIC_APP_URL}/api/payments/webhook`.

## Database setup
Run `npm run db:push` and `npm run db:seed` against the production database once `DATABASE_URL` is set.

## Local development
`npm install && npm run dev`
