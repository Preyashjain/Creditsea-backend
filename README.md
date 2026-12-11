# CreditSea Backend (prototype)

An early Express and MongoDB backend for a loan application flow.

## What works

- `POST /api/loans/apply` takes `userId`, `amount` and `tenure` (months) and records a pending application.
- `GET /api/loans/:userId` returns the status of that user's application.

## Status

This is an unfinished prototype. Loan applications are kept in memory, not yet in MongoDB, although a `Loan` model with statuses from Submitted to Disbursed is defined. The auth routes and OTP service are placeholders and are not wired into the server.

## Run it

```bash
cp .env.example .env
npm install
npm run dev
```

**Stack:** Node.js, Express 5, Mongoose, bcrypt, JSON Web Tokens.
