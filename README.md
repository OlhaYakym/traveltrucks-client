TravelTrucks - Camper Rental Platform
A modern web application for TravelTrucks company, providing a seamless experience for browsing and booking camper rentals.

🚀 Live Demo
View Live Site - https://traveltrucks-client-5puk.vercel.app

📋 Overview
TravelTrucks is a frontend application built with Next.js that allows users to explore available campers, filter them by various criteria, view detailed information with reviews, and book their preferred vehicle. The application features a clean, user-friendly interface with advanced filtering capabilities and persistent favorites management.

✨ Key Features

Home Page: Engaging banner with call-to-action button

Catalog Page:
Browse all available campers
Advanced filtering by location, body type, and amenities
Add campers to favorites (persists across page refreshes)
Load more functionality with backend pagination

Camper Details Page:

Detailed vehicle information and photo gallery
User reviews with 5-star rating system
Features tab displaying vehicle characteristics
Booking form with success notifications
Comprehensive vehicle specifications

🛠️ Technology Stack

Framework: Next.js 15 (App Router)
Language: TypeScript
State Management: Zustand
HTTP Client: Axios
Styling: CSS Modules
Deployment: Vercel/Netlify

📦 Installation

Clone the repository:

git clone https://github.com/OlhaYakym/traveltrucks-client

Navigate to project directory:

cd travel-trucks

Install dependencies:

npm install

Start development server:

npm run dev

Open http://localhost:3000 in your browser

🔧 Usage
Browsing Campers

Navigate to the catalog from the home page via "View Now" button
Use filters to narrow down options by:

Location
Body type (Van, Fully Integrated, Alcove)
Amenities (AC, kitchen, bathroom, etc.)

Click "Load More" to view additional results

Viewing Details

Click "Show more" on any camper card to view full details
Switch between "Features" and "Reviews" tabs
View photo gallery and specifications

Booking

Fill out the booking form with your details
Submit to receive confirmation notification

Favorites

Click the heart icon to add/remove campers from favorites
Your favorites persist across sessions

🗂️ Project Structure
travel-trucks/
├── app/
│ ├── page.tsx # Home page
│ ├── layout.tsx # Root layout
│ ├── globals.css # Global styles
│ ├── catalog/
│ │ ├── page.tsx # Catalog page
│ │ ├── page.module.css # Catalog styles
│ │ ├── [id]/
│ │ │ ├── page.tsx # Individual camper page
│ │ │ └── page.module.css
│ │ ├── components/ # Catalog-specific components
│ │ └── lib/ # Catalog utilities
│ ├── api/ # API route handlers
│ └── store/ # Zustand store
├── components/ # Shared components
├── lib/ # Shared utilities
├── public/ # Static assets
├── types/ # TypeScript type definitions
├── next.config.ts # Next.js configuration
├── tsconfig.json # TypeScript configuration
├── package.json # Project dependencies
└── README.md # Project documentation

🌐 API Integration
The application uses a RESTful API for camper data:

Base URL: https://66b1f8e71ca8ad33d4f5f63e.mockapi.io
GET /campers - Fetch all campers (with server-side filtering)
GET /campers/:id - Fetch specific camper details

All filtering and pagination is handled server-side for optimal performance.

🎨 Key Technical Implementations

Server-Side Filtering: All catalog filtering performed via API queries
Persistent State: Favorites stored in localStorage and managed via Zustand
Responsive Routing: Next.js App Router with dynamic routes
Type Safety: Full TypeScript implementation across components
Component Architecture: Modular, reusable components following DRY principles
Loading States: Async loaders for improved UX during data fetching

📝 Available Scripts

npm run dev - Start development server
npm run build - Build for production
npm start - Start production server
npm run lint - Run ESLint

👤 Author
Olha Yakymenko

GitHub: https://github.com/OlhaYakym

📄 License
This project is created as part of a technical assessment.

⭐ If you found this project helpful, please consider giving it a star!RetryClaude does not have the ability to run the code it generates yet.
