# 🍽️ Meal Calorie Tracker

A modern and responsive calorie tracking frontend built with **Next.js**, **TypeScript**, **Tailwind CSS**, **Zustand**, and **Zod**. The app allows users to register, log in, search meals, and view calorie and nutrition insights in a clean dark/light themed interface.

## Live Demo

**Vercel:** https://meal-calorie-frontend-jainish.vercel.app/

## Features

- User authentication with Register and Login
- Protected routes for Dashboard and Calories pages
- Meal calorie search with servings support
- Per-serving and total calorie calculation
- Macronutrient details including protein, carbohydrates, and fat
- Ingredient breakdown with nutrition info
- User-specific persisted meal history
- Zustand state management
- Form validation with Zod and React Hook Form
- Responsive design for desktop and mobile
- Dark and light theme support
- Smooth modern UI with reusable components

## Tech Stack

- Next.js 14+
- TypeScript
- Tailwind CSS
- shadcn/ui
- Zustand
- Zod
- React Hook Form
- Axios
- Framer Motion
- Recharts

## Project Structure
```bash
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── login/
│   │   └── page.tsx
│   ├── register/
│   │   └── page.tsx
│   ├── dashboard/
│   │   └── page.tsx
│   └── calories/
│       └── page.tsx
├── components/
│   ├── auth/
│   ├── layout/
│   ├── meal/
│   └── ui/
├── constants/
├── hooks/
├── lib/
├── stores/
├── types/
└── assets/
```
Getting Started
1. Clone the repository
git clone https://github.com/jainish2222/meal-calorie-frontend-jainish.git
cd meal-calorie-frontend-jainish
2. Install dependencies
npm install
3. Create environment file

Create a .env.local file in the root of the project and add:

NEXT_PUBLIC_API_BASE_URL=https://xpcc.devb.zeak.io
4. Run the development server
npm run dev

Open http://localhost:3000 in your browser.

Authentication Flow
Users can register with name, email, and password
After login, auth data is stored using Zustand persist
Protected routes redirect unauthenticated users to /login
On logout, auth state is cleared
Meal history is stored separately for each logged-in user
Meal Search Flow
Enter a dish name and number of servings
The app sends the request to the calorie API
Results include:
dish name
calories per serving
total calories
macronutrients
ingredient breakdown
matched USDA food details
State Management

The app uses Zustand for:

authentication state
persisted user session
meal results
user-specific meal history

Meal history is scoped per user, so one user cannot see another user’s meal searches after logging in.

UI Highlights
Clean purple and lime visual theme
Dark/light mode toggle
Responsive header and mobile sidebar
Reusable UI components with shadcn/ui
Empty states, hover states, and polished table/cards


Screenshots

Login
<img width="707" height="401" alt="image" src="https://github.com/user-attachments/assets/e0b8670d-0a34-400c-b44f-179b47f87740" />

Register
<img width="717" height="395" alt="image" src="https://github.com/user-attachments/assets/02f18ebc-1263-4bf5-b012-85ac337e0685" />

Dashboard
<img width="527" height="370" alt="image" src="https://github.com/user-attachments/assets/1f46adeb-a134-487a-a4fd-d85b14a713e5" />

Calories Page
<img width="563" height="405" alt="image" src="https://github.com/user-attachments/assets/9fee7275-5ed0-4955-ace9-7e1ec6b06123" />
<img width="560" height="377" alt="image" src="https://github.com/user-attachments/assets/42fa8994-8c22-42e7-9f58-97946befe107" />

Scripts
npm run dev
npm run build
npm run start
npm run lint
Deployment

The project is deployed on Vercel:

https://meal-calorie-frontend-jainish.vercel.app/

screen shorts:



Notes
Built as a frontend assignment project
Focused on clean architecture, typed API handling, and good UX
Backend is consumed from the provided hosted API
No backend implementation is included in this repository
Author

Jainish

GitHub: https://github.com/jainish2222
