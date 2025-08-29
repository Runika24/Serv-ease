# ServEase - Service Booking Platform

## Project Overview

ServEase is a comprehensive full-stack service booking platform built with the MERN stack (MongoDB, Express.js, React, Node.js). The application provides a marketplace for users to discover, book, and review various services, with separate interfaces for regular users and administrators.

=> ServEase is a full-stack service booking platform inspired by Urban Company, designed to connect users with various professional services easily and efficiently. It aims to simplify service booking, management, and delivery through an intuitive interface and powerful backend.

--> Serv – from Services, representing the core functionality of the platform (offering services). 
--> Ease – indicating simplicity, convenience, and user-friendliness.

Together, ServEase = Service + Ease, meaning:
** Easy to find services
** Easy to book services
** Easy for admins to manage services and manage users

##  Architecture

### Frontend (React + Vite)
- **Framework**: React 19.1.0 with Vite
- **Styling**: Bootstrap 5 + Custom CSS
- **Routing**: React Router DOM v7
- **State Management**: React Context API
- **Icons**: Bootstrap Icons + FontAwesome
- **Notifications**: React Toastify
- **Charts**: Recharts for analytics

### Backend (Node.js + Express)
- **Runtime**: Node.js with Express 5.1.0
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT + bcryptjs
- **Email**: Nodemailer for password reset
- **CORS**: Enabled for frontend communication

## Project Structure


PROJECT/
├── BACKEND/
│   ├── Controllers/          # Business logic
│   │   ├── adminController.js
│   │   ├── authController.js
│   │   ├── BookingController.js
│   │   ├── reviewsController.js
│   │   └── servicesController.js
│   ├── Models/               # Database schemas
│   │   ├── BookingModel.js
│   │   ├── ReviewModel.js
│   │   ├── servicesModel.js
│   │   └── User.js
│   ├── Routes/               # API endpoints
│   │   ├── adminRoutes.js
│   │   ├── adminServiceRoutes.js
│   │   ├── analytics.js
│   │   ├── authRoutes.js
│   │   ├── BookingRoutes.js
│   │   ├── ReviewRoutes.js
│   │   └── servicesRoutes.js
│   ├── middleware/           # Authentication middleware
│   │   └── auth.js
│   ├── utils/                # Utility functions
│   │   └── sendEmail.js
│   ├── Server.js            # Main server file
│   └── package.json
│
└── FRONTEND/
    ├── src/
    │   ├── Components/       # Reusable components
    │   │   ├── AdminDashboard.jsx
    │   │   ├── AdminOverview.jsx
    │   │   ├── AdminRoute.jsx
    │   │   ├── AllBookings.jsx
    │   │   ├── BookService.jsx
    │   │   ├── Footer.jsx
    │   │   ├── HeroSection.jsx
    │   │   ├── ManageServices.jsx
    │   │   ├── navbar.jsx
    │   │   ├── NotFound.jsx
    │   │   ├── PrivateRoute.jsx
    │   │   ├── RequireAuth.jsx
    │   │   ├── ReviewForm.jsx
    │   │   ├── ReviewList.jsx
    │   │   ├── ReviewStats.jsx
    │   │   ├── ServiceAnalytics.jsx
    │   │   ├── ServiceCards.jsx
    │   │   ├── ServiceDetails.jsx
    │   │   ├── ServiceReview.jsx
    │   │   ├── Services.jsx
    │   │   ├── ServicesAdmin.jsx
    │   │   ├── UserDashboard.jsx
    │   │   └── UserProfile.jsx
    │   ├── pages/            # Page components
    │   │   ├── admin/
    │   │   │   └── AddService.jsx
    │   │   ├── ForgotPassword.jsx
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── MyOrders.jsx
    │   │   ├── Register.jsx
    │   │   ├── AboutUs.jsx
    │   │   └── ResetPassword.jsx
    │   ├── context/          # React Context
    │   │   └── AuthContext.jsx
    │   ├── styles/           # CSS files
    │   │   ├── AdminDashboard.css
    │   │   ├── Auth.css
    │   │   ├── BookService.css
    │   │   ├── Dashboard.css
    │   │   ├── Footer.css
    │   │   ├── HeroSection.css
    │   │   ├── Home.css
    │   │   ├── Logo.css
    │   │   ├── MyOrders.css
    │   │   ├── Navbar.css
    │   │   ├── ResetPassword.css
    │   │   ├── ServiceCards.css
    │   │   ├── ServiceDetails.css
    │   │   ├── AboutUS.css
    │   │   └── ServicesAdmin.css
    │   ├── authService.js    # Authentication service   
    │   ├── App.jsx          # Main App component
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx         # Entry point
    ├── public/
    ├── package.json
    └── vite.config.js
```

##  Key Features

### User Features
- **Authentication**: Register, login, password reset
- **Service Discovery**: Browse and search services
- **Booking System**: Book services with scheduling
- **Order Management**: View and manage bookings
- **Reviews & Ratings**: Leave reviews for services
- **User Profile**: Manage personal information

### Admin Features
- **Dashboard**: Overview of platform metrics
- **Service Management**: Add, edit, delete services
- **Booking Management**: View all bookings
- **Analytics**: Service performance analytics
- **User Management**: Manage user accounts

## 🚀 API Endpoints

### Authentication Routes (/api/auth)
- POST /register - User registration
- POST /login - User login
- POST /forgot-password - Password reset request
- POST /reset-password/:token - Password reset

### Service Routes (/api/services)
- GET / - Get all services
- GET /:id - Get service details
- POST / - Create new service (admin)
- PUT /:id - Update service (admin)
- DELETE /:id - Delete service (admin)

