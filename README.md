🍽️ Calorie Tracker

A modern calorie tracking frontend built with Next.js, TypeScript, Tailwind CSS, shadcn/ui, Zustand, and Zod.

This app allows users to register, log in, search meal calories, and view detailed nutrition insights including calories, macronutrients, and USDA food data.

🚀 Features
🔐 User authentication (Register & Login)
🛡️ Protected routes (Dashboard & Calories pages)
🔍 Meal calorie search
🍱 Per-serving & total calorie breakdown
🧬 Macronutrient insights (Protein, Carbs, Fats)
📊 USDA matched food details
🧾 Ingredient breakdown view
🗂️ Zustand state management (Auth + Meal history)
✅ Form validation using Zod + React Hook Form
🎨 Responsive UI with dark/light mode
✨ Smooth animations using Framer Motion
🧰 Tech Stack
Next.js 14+
TypeScript
Tailwind CSS
shadcn/ui
Zustand
Zod
React Hook Form
Axios
Framer Motion
Recharts
⚙️ Getting Started
1. Install dependencies
npm install
2. Setup environment variables

Create a .env.local file in the root:

NEXT_PUBLIC_API_BASE_URL=https://xpcc.devb.zeak.io

(Optional) Create .env.example:

NEXT_PUBLIC_API_BASE_URL=https://xpcc.devb.zeak.io
3. Run development server
npm run dev

Open in browser:

http://localhost:3000
📜 Available Scripts
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Run production server
npm run lint     # Run lint checks
📁 Project Structure
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── login/page.tsx
│   ├── register/page.tsx
│   ├── dashboard/page.tsx
│   └── calories/page.tsx
│
├── components/
│   ├── auth/
│   ├── meal/
│   ├── layout/
│   └── ui/
│
├── hooks/
├── lib/
├── stores/
├── types/
└── constants/
🔐 Authentication Flow
Users register with:
First Name
Last Name
Email
Password
Users log in using email & password
Auth state is managed via Zustand
Protected routes redirect unauthenticated users to /login
Expired or invalid tokens are automatically cleared
🔗 API Integration
Authentication
POST /auth/register
POST /auth/login
Calories
POST /get-calories
Headers for Protected Routes
Authorization: Bearer <token>
⚠️ Error Handling

Handles API responses like:

400 → Validation error
401 → Unauthorized (missing token)
403 → Invalid/expired token
404 → Dish not found
409 → Email already exists
422 → No calorie data found
429 → Too many requests
500 → Server error
🎨 UI Highlights
🎯 Purple + Lime design system
📱 Fully responsive layout
🌙 Dark / Light mode support
💎 Premium animated result cards
📊 Interactive nutrition charts
🚀 Deployment

You can deploy on:

Vercel (Recommended)
Docker
Netlify (if compatible)
Production Environment Variable
NEXT_PUBLIC_API_BASE_URL=https://xpcc.devb.zeak.io
🐳 Docker
Build Image
docker build -t calorie-tracker .
Run Container
docker run -p 3000:3000 calorie-tracker