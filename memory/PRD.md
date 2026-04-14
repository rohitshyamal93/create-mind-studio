# Create Mind Studio — EdTech Website PRD

## Original Problem Statement
Build a modern, fully responsive multi-page EdTech website for "Create Mind Studio". Pages: Home, Store, Product Details, Checkout, AI Assistant, Analytics Dashboard, Quiz Generator, LMS Login, Contact.

**Design Pivot (User-mandated):** Warm soft yellow (#F5B731 / mustard), dark charcoal (#1A1A2E), and soft cream (#FDF9F1) theme. Do NOT change content, sections, text, button names, routes, or functionality — only visual CSS.

## Architecture
```
/app/
├── backend/
│   ├── server.py          (FastAPI, MongoDB, JWT auth, AI endpoints, products data)
│   ├── requirements.txt
│   └── .env               (MONGO_URL, DB_NAME, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD, EMERGENT_LLM_KEY)
├── frontend/
│   ├── src/
│   │   ├── App.js         (React Router with all 9 routes)
│   │   ├── App.css        (Global theme: yellow/charcoal/cream + program-animate CSS)
│   │   ├── context/AuthContext.js
│   │   ├── components/    (Navbar.js, Footer.js, ui/)
│   │   └── pages/
│   │       ├── HomePage.js           (Hero, Stats, Features, Our Programs, Featured Kits, CTA)
│   │       ├── StorePage.js
│   │       ├── ProductDetailPage.js  (OLD teal/blue theme — needs update)
│   │       ├── CheckoutPage.js       (OLD teal/blue theme — needs update)
│   │       ├── AIAssistantPage.js
│   │       ├── DashboardPage.js
│   │       ├── QuizGeneratorPage.js
│   │       ├── LMSLoginPage.js
│   │       └── ContactPage.js
│   ├── package.json
│   └── .env               (REACT_APP_BACKEND_URL)
└── memory/
    ├── PRD.md
    └── test_credentials.md
```

## What's Been Implemented

### Backend (server.py) — COMPLETE
- JWT Authentication: register, login, logout, /me endpoints
- Brute-force protection (5 attempts, 15-min lockout)
- Products API: GET /products, GET /products/{id} (6 products in-memory)
- Orders API: POST /orders (with GST, shipping, coupon MINDLAB10)
- AI Chat: POST /ai/chat (Emergent LLM, gpt-4.1-mini, session-based)
- AI Quiz: POST /ai/quiz (JSON quiz generation)
- AI Analytics: GET /ai/analytics (static performance data)
- Contact: POST /contact
- Admin seeded on startup: admin@createmind.com / Admin@123

### Frontend — Mostly Complete
- All 9 pages created with mustard yellow theme
- HomePage: Hero, Stats, Smart Education, Features, **Our Programs** (NEW), Featured Kits, Easy Learning, CTA
  - Our Programs section: 5 programs with alternating zig-zag layout, scroll animations, icons, Learn More buttons
- Theme applied: Navbar, Footer, Home, Store, LMS Login, Contact, AI Assistant, Dashboard, Quiz
- ProductDetailPage & CheckoutPage: OLD teal/blue theme (PENDING update)

### 3rd Party Integrations
- Emergent LLM Key (sk-emergent-8E162E5CcE2DeC9388): AI Chat + Quiz live
- Razorpay: DEFERRED (user said "skip for now")

## Key Data Models
- Users: {user_id, email, password_hash, name, role, created_at}
- Products: in-memory PRODUCTS array (6 items)
- Orders: {order_id, product_id, quantity, pricing, shipping info, status}
- Contacts: {id, name, email, phone, school, message, inquiry_type}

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

## Prioritized Backlog

### P0 — Done
- [x] ProductDetailPage.js and CheckoutPage.js updated to yellow/charcoal theme
- [x] Our Programs moved to dedicated page (/programs) with navbar link
- [x] Hero redesigned — single CTA, geometric shapes, label pill, premium layout
- [x] App.js route /programs added
- [x] Backend all endpoints verified (auth, products, AI chat, quiz, analytics, orders)

### P1 — High
- [ ] Verify AI features end-to-end (chat, quiz, analytics)
- [ ] Full auth flow testing (register, login, JWT cookies)

### P2 — Medium (Deferred)
- [ ] Razorpay integration (user deferred — needs API keys)

### P3 — Future / Backlog
- [ ] LMS dashboard with course progress tracking
- [ ] Student profile page
- [ ] Email notifications on order confirmation
- [ ] Break server.py into route modules (refactoring)
- [ ] Add admin panel for managing orders/contacts
