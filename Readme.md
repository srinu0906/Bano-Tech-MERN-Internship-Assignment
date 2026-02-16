
# MERN Frontend Internship Assignment

A production-structured React frontend application built using **React (Vite)** and **CSS Modules**, implementing authentication, protected dashboard routes, API integration, and persistent theme settings.

This project demonstrates scalable frontend architecture, reusable components, clean code practices, and real-world dashboard functionality.

---

# Live Features

## Landing Page

* Pixel-close layout implementation based on Figma design
* Responsive across desktop and mobile
* Semantic HTML structure
* CSS Modules styling
* Reusable Button component
* Gradient hero section and CTA

---

## Authentication System

* Login page with form validation
* Fake JWT token stored in localStorage
* Protected routes
* Logout functionality
* Route redirection if unauthenticated

Auth logic centralized in:

```
src/utils/auth.js
```

---

## Dashboard Layout

Reusable layout with:

* Sidebar navigation
* Dashboard summary
* Users page
* Settings page
* Logout control

Layout component:

```
src/components/Layout/DashboardLayout.jsx
```

---

## Dashboard Summary

Dynamic stat cards displaying derived data:

* Total users
* Users with company
* Users with website
* Filtered email metrics

Data fetched from:

```
https://jsonplaceholder.typicode.com/users
```

---

## Users Management

Features implemented:

* API integration
* Loading state
* Error handling
* Search by name or email
* Sorting (A–Z, Z–A)
* Client-side pagination
* Table layout display
* Empty state handling

Service layer:

```
src/services/userService.js
```

---

## Settings Page

Features:

* Light/Dark theme toggle
* Theme persistence using localStorage
* Profile form UI
* Persistent theme across reloads

Theme utilities:

```
src/utils/theme.js
```

---

# Tech Stack

* React (Vite)
* React Router DOM
* CSS Modules
* JavaScript (ES6+)
* LocalStorage API
* Fetch API

No UI libraries used.

---

# Project Structure

```
src/
│
├── app/
│   ├── App.jsx
│   └── routes.jsx
│
├── components/
│   ├── Button/
│   ├── Input/
│   ├── Loader/
│   ├── Layout/
│   ├── ProtectedRoute.jsx
│   └── StatCard.jsx
│
├── pages/
│   ├── Landing/
│   ├── Login/
│   ├── Dashboard/
│   ├── Users/
│   └── Settings/
│
├── services/
│   └── userService.js
│
├── utils/
│   ├── auth.js
│   └── theme.js
│
├── styles/
│   ├── globals.css
│   └── variables.css
│
└── main.jsx
```

---

# Reusable Components

Reusable UI components implemented:

* Button
* Input
* Loader
* StatCard
* DashboardLayout

These ensure scalability and maintainability.

---

# Protected Routing

Protected routes implemented using:

```
src/components/ProtectedRoute.jsx
```

Unauthorized users are redirected to login.

---

# Installation and Setup

Clone the repository:

```
git clone <your-repo-url>
```

Navigate to project folder:

```
cd mern-frontend-intern
```

Install dependencies:

```
npm install
```

Run development server:

```
npm run dev
```

Open in browser:

```
http://localhost:5173
```

---

# Architectural Decisions

This project follows production-level frontend architecture:

* Separation of concerns
* Reusable components
* Service-based API layer
* Utility-based auth and theme handling
* Layout-based page structure
* Modular CSS using CSS Modules

---

# Assignment Requirements Coverage

| Requirement              | Status      |
| ------------------------ | ----------- |
| Landing page             | Implemented |
| Responsive design        | Implemented |
| Authentication           | Implemented |
| Protected routes         | Implemented |
| Dashboard summary        | Implemented |
| Users API integration    | Implemented |
| Search functionality     | Implemented |
| Sorting                  | Implemented |
| Pagination               | Implemented |
| Loading and error states | Implemented |
| Settings page            | Implemented |
| Theme persistence        | Implemented |
| Reusable components      | Implemented |

---

# Author

Name: Vakada Srinu
Role: MERN Stack Developer (Internship Applicant)

---

# Notes

This project was implemented without using any UI libraries or templates, focusing entirely on clean architecture, reusable components, and maintainable frontend engineering practices.
