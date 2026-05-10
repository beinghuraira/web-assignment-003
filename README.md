# Web Engineering – Assignment 03

**Live URL:** <!-- Replace with your deployed URL -->  
**GitHub:** <!-- This repo URL -->

---

## Assignment Overview

A Single Page Application (SPA) built with **React**, **Firebase Firestore**, and **React Router DOM** that implements full CRUD (Create, Read, Update, Delete) operations.

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | Frontend UI |
| Vite | Build tool |
| React Router DOM v6 | SPA routing & dynamic routes |
| Firebase Firestore | NoSQL cloud database |
| Firebase Hosting / Vercel | Deployment |

## Routes

| Route | Page | Description |
|---|---|---|
| `/` | Home | Landing page |
| `/items` | All Items | Read all Firestore documents |
| `/items/:id` | View Item | Dynamic route – single document |
| `/create` | Create Item | Add new Firestore document |
| `/edit/:id` | Edit Item | Update existing document |

## Setup Instructions

### 1. Clone the repo
```bash
git clone <repo-url>
cd web-assignment-03
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure Firebase

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Add a **Web App** and copy the config
4. Enable **Firestore Database** (test mode)
5. Paste your config into `src/firebase/config.js`

### 4. Run locally
```bash
npm run dev
```

### 5. Build for production
```bash
npm run build
```

### 6. Deploy to Vercel
```bash
npx vercel
```
Or connect your GitHub repo to [vercel.com](https://vercel.com) for auto-deploy.

### 7. Deploy to Firebase Hosting (alternative)
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```

## Project Structure

```
src/
├── firebase/
│   └── config.js          # Firebase initialization
├── components/
│   ├── Navbar.jsx          # Persistent navbar across all routes
│   ├── Navbar.css
│   └── Toast.jsx           # Notification component
├── pages/
│   ├── Home.jsx            # Landing page
│   ├── Home.css
│   ├── CreateItem.jsx      # Create – Firestore addDoc
│   ├── AllItems.jsx        # Read All – Firestore getDocs + Delete
│   ├── AllItems.css
│   ├── ViewItem.jsx        # Read Single – dynamic route /items/:id
│   ├── ViewItem.css
│   ├── EditItem.jsx        # Update – Firestore updateDoc
│   └── Form.css            # Shared form styles
├── App.jsx                 # Router + route definitions
├── main.jsx                # React entry point
└── index.css               # Global styles
```

---

*University of Lahore · BSCS · Spring 2026 · Web Engineering*
