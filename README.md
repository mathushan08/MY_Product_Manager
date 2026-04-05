# Product Manager

A simple, fast web application for tracking and managing a product inventory. Built entirely on the frontend with data persisting to the browser. 

## Features

- **Product Management:** Add, edit, and delete products from a central dashboard.
- **Filtering & Search:** Real-time search by name, and quick filters by category.
- **Views:** Toggle between a grid layout for visual browsing and a list view for dense data.
- **Data Persistence:** Uses `localStorage` so your data doesn't wipe on refresh.
- **Dark Mode:** Easily toggle light and dark themes.

## 🌟 Bonus Features Implemented

I have successfully completed all the optional bonus features requested for this assignment:

- **Form Validation:** Robust client-side validation using **Zod** & **React Hook Form**. Validates names, prevents negative prices/stock, tracks text lengths, and verifies URLs instantly.
- **Search & Filter:** Real-time search across product names and dynamic category filtering directly in the header.
- **Toast Notifications:** Clean and smooth popup feedback messages powered by **Sonner**. Whenever a product is added, updated, or deleted, a toast slides in to confirm the action.
- **Dark Mode:** A fully native dark mode toggle using **next-themes** and custom CSS variables, elegantly swapping between a bright, clean layout to a deep, modern dashboard aesthetic.

## Setup

You need Node.js installed to run this project.

1. Install the dependencies:
   ```sh
   npm install
   ```

2. Start the development server:
   ```sh
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:3000`.

## Tech Stack

- Next.js (React)
- Tailwind CSS (v4)
- React Hook Form + Zod (Validation)
- Base UI / Radix UI 
- Lucide React (Icons)
