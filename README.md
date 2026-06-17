# Recipe Recommendation System

A full-stack web application that helps users discover, search, and explore recipes with personalized recommendations. The platform allows users to find recipes based on ingredients, save favorites, and receive tailored recipe suggestions through an intuitive and responsive interface.

**React (Vite) • Node.js • Express • MongoDB**

---

## The Problem

Many users struggle to decide what to cook with the ingredients they already have. Existing recipe platforms often provide generic results without personalization, making it difficult to find relevant recipes quickly.

---

## The Solution

Recipe Recommendation System provides intelligent recipe discovery by allowing users to search recipes by ingredients or recipe names while offering personalized recommendations based on user preferences and interactions.

---

## Architecture

User Search Request

↓

Recipe Search Engine

↓

Recommendation Module

├── Ingredient-Based Search

├── Recipe Name Search

└── Personalized Recommendations

↓

Favorites Management

↓

MongoDB Database

↓

React Frontend + Express Backend

---

## Tech Stack

| Layer             | Technology         |
| ----------------- | ------------------ |
| Frontend          | React + Vite       |
| Backend           | Node.js + Express  |
| Database          | MongoDB            |
| API Communication | REST APIs          |
| Styling           | CSS / Tailwind CSS |
| Development Tools | npm, Vite          |

---

## Key Features

* Recipe Search — Find recipes using ingredients or recipe names
* Personalized Recommendations — Suggest recipes based on user preferences
* Favorites Management — Save and access favorite recipes anytime
* Responsive Design — Optimized for desktop and mobile devices
* Fast Search Experience — Efficient recipe retrieval and filtering
* User-Friendly Interface — Clean and intuitive navigation

---

## Running Locally

### Prerequisites

* Node.js
* npm
* MongoDB

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
node server.js
```

Open:

```text
http://localhost:5173
```

---

## Use Case

A user enters available ingredients such as "tomato, onion, and cheese" → The system searches the recipe database → Recommended recipes are displayed based on matching ingredients and user preferences → The user can view recipe details and save favorites for future access.

---

## Author

**Nikshith Dara**

Frontend Developer | Full Stack Developer

LinkedIn | GitHub | Portfolio
