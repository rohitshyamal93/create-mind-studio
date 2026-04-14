# Create Mind Studio — EdTech Website PRD

## Original Problem Statement
Build a modern, fully responsive multi-page EdTech website for "Create Mind Studio". Pages: Home, Our Programs, Store, Product Details, Checkout, AI Assistant, Analytics Dashboard, Quiz Generator, LMS Login, Contact.

**Design:** Warm soft yellow (#F5B731), dark charcoal (#1A1A2E), cream (#FDF9F1). Only visual CSS changes — no content/functionality changes.

## Architecture
```
/app/
├── backend/
│   ├── server.py          (FastAPI, MongoDB, JWT, AI endpoints)
│   ├── requirements.txt
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── App.js         (10 routes including /programs)
│   │   ├── App.css        (global theme + program-animate scroll CSS)
│   │   ├── context/AuthContext.js
│   │   ├── components/    (Navbar.js, Footer.js, ui/)
│   │   └── pages/
│   │       ├── HomePage.js           ✅ Redesigned hero, single CTA, overflow-x fix
│   │       ├── OurProgramsPage.js    ✅ NEW — 5 programs, zig-zag, CTA strip
│   │       ├── StorePage.js          ✅
│   │       ├── ProductDetailPage.js  ✅ Yellow/charcoal theme
│   │       ├── CheckoutPage.js       ✅ Yellow/charcoal, coupon, order flow
│   │       ├── AIAssistantPage.js    ✅ Live GPT chat
│   │       ├── DashboardPage.js      ✅ Analytics
│   │       ├── QuizGeneratorPage.js  ✅ Live GPT quiz
│   │       ├── LMSLoginPage.js       ✅
│   │       └── ContactPage.js        ✅
│   ├── package.json
│   └── .env
└── memory/
    ├── PRD.md
    └── test_credentials.md
```

## What's Been Implemented (Complete)

### Backend — COMPLETE ✅
- JWT Auth: register, login, logout, /me, brute-force protection (5 attempts / 15-min lockout)
- Products API: GET /products, GET /products/{id} — 6 in-memory products
- Orders API: POST /orders — with GST (18%), shipping, coupon MINDLAB10 (10% off)
- AI Chat: POST /ai/chat — Emergent LLM gpt-4.1-mini, session-based
- AI Quiz: POST /ai/quiz — JSON quiz generation with MCQs
- AI Analytics: GET /ai/analytics — performance data
- Contact: POST /contact
- Admin auto-seeded on startup: admin@createmind.com / Admin@123

### Frontend — COMPLETE ✅
- All 10 pages with yellow/charcoal/cream theme
- Hero: label pill, 3-line heading with badge-dark, description right, single "Get Started" CTA, floating stat badges (98% / 10K+), geometric decorators, overflow-x-hidden fix
- Our Programs (/programs): yellow page header, 5 programs zig-zag, scroll fade-in, CTA strip
- Navbar: Home | Our Programs | Store | Contact | AI Tools (dropdown)
- Checkout: form validation, coupon MINDLAB10, order confirmation screen
- All pages mobile responsive

### Testing — COMPLETE ✅
- Backend: 17/17 tests PASSED (100%) — pytest in /app/backend/tests/
- Frontend: All critical flows passed (95%) — auth, store, product, checkout, AI, quiz, contact
- Mobile: Both / and /programs responsive at 390px
- Deployment health check: PASSED — ready for deployment

## Credentials
- Admin: admin@createmind.com / Admin@123
- Test student: student@test.com / Test@1234
- Coupon: MINDLAB10

## API Endpoints
- POST /api/auth/register
- POST /api/auth/login  
- POST /api/auth/logout
- GET  /api/auth/me
- GET  /api/products
- GET  /api/products/{id}
- POST /api/orders
- POST /api/ai/chat
- POST /api/ai/quiz
- GET  /api/ai/analytics
- POST /api/contact

## Backlog

### P2 — Deferred
- [ ] Razorpay payment integration (user deferred — awaiting API keys)

### P3 — Future
- [ ] LMS course progress tracking
- [ ] Student profile page
- [ ] Email notifications on order
- [ ] Admin panel for orders/contacts management
- [ ] Break server.py into route modules
