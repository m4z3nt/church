# 🕯️ СвятаТреба

Vertical-slice MVP: order a candle to be lit in a monastery, end-to-end.

Stack: Next.js 14 (App Router) · TypeScript · Tailwind · Prisma + SQLite · Stripe · Resend · Zustand.

## Quickstart

```bash
cp .env.example .env          # leave Stripe/Resend empty for dev fallback
npm install
npx prisma db push            # creates prisma/dev.db
npm run db:seed               # seeds 1 Athos monastery + 3 icons
npm run dev
```

Open <http://localhost:3000>.

### Dev fallback (no keys)

If `STRIPE_SECRET_KEY` is empty, `/api/checkout` marks the order as `paid`
immediately and triggers email (stubbed to console when `RESEND_API_KEY` is
empty). This lets you walk the whole flow with zero external services.

### Real Stripe

1. Add `STRIPE_SECRET_KEY` from the Stripe test dashboard.
2. Run `stripe listen --forward-to localhost:3000/api/webhook/stripe` and copy
   the signing secret into `STRIPE_WEBHOOK_SECRET`.
3. Checkout will redirect to Stripe-hosted Checkout. Use card `4242 4242 4242 4242`.

## What's in this slice

- Home + services grid
- `/services/svichka` — pick monastery → pick icon → add names → add to cart
- `/monasteries` + `/monasteries/[slug]`
- `/cart`, `/checkout`, `/checkout/success`
- `POST /api/checkout` — creates orders, Stripe session (or dev fallback)
- `POST /api/webhook/stripe` — marks paid, sends confirmation email

## Next steps (not in this slice)

- Auth (NextAuth) and personal cabinet
- Other 6 services (zapyska, sorokoust, akafist, psaltyr, panahyda, afon)
- Admin panel + photo-report upload
- i18n (ru/en) — message structure ready, just one locale wired
- LiqPay/Monobank
- Prayer library + blog + church calendar
