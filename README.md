# LearnLingo

**LearnLingo** is a modern web application that connects students with qualified
language tutors.  
The platform allows users to browse a catalog of teachers, filter by language,
level, and price, add favorites, and book trial lessons — with full
authentication and data persistence powered by Firebase.

---

## About the Project

This application was created as part of a **Fullstack course**.  
The goal is to practice working with React, Redux Toolkit, Firebase, and the
full development cycle:  
from layout and API integration to authentication and storing user data.

---

## Features

- Catalog of teachers with cards and detailed information
- Filtering by languages, knowledge levels (A1–C2), and hourly price
- Pagination (`Load More` button)
- ❤️ Favorites
  - stored in localStorage (unauthenticated users)
  - stored in Firestore (authenticated users)
- Authentication (registration, login, logout) via Firebase Authentication
- Booking a trial lesson through a validated form
- Push notifications (toasts) for user feedback
- Feature protection — Favorites available only to logged-in users

---

## Technologies

- **Frontend**: React, React Router, Redux Toolkit, React Select, React Hot
  Toast
- **State Management**: Redux Toolkit + createAsyncThunk
- **UI/UX**: CSS Modules, custom select styles, responsive design
- **Backend/Database**: Firebase (Authentication, Firestore, Realtime Database)
- **Deployment**: Vercel (frontend), Firebase Hosting/DB
- **Other**: Axios, ESLint, Prettier

---

## Design

- Source: Figma
- Main colors:
  - `#F4C550` — accent yellow
  - `#121417` — base black
  - gray shades for secondary text

**UI elements:**

- Teacher cards with photo, rating, conditions
- Custom-styled selects
- Multiple button types (primary, secondary, icon)
- Modal windows

---

## Technical Requirements

1. **Home Page**
   - Banner, description, CTA button to catalog
2. **Teachers Page**
   - List of teachers (paginated)
   - Filters (language, level, price)
   - `Load More` button
   - "No results found" message
3. **Favorites Page**
   - Available only to authenticated users
   - List of saved teachers
   - Ability to remove teachers from favorites
4. **Authentication**
   - Registration, login, logout
   - Session persistence
5. **Booking Form**
   - Modal booking window
   - Form validation
   - Success/error notifications
6. **General Requirements**
   - Responsive design
   - Clean, intuitive UI
   - State managed via Redux Toolkit

---

## Screenshots

### Home Page

![Home Page](./docs/Home.png)

### Teachers Catalog

![Teachers List](./docs/Teachers.png)

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/LarysaDrahuzia/LearnLingo

### 2. Install dependencies

npm install

### 3. Set up environment variables

VITE_FB_API_KEY=...
VITE_FB_AUTH_DOMAIN=...
VITE_FB_PROJECT_ID=...
VITE_FB_STORAGE_BUCKET=...
VITE_FB_MSID=...
VITE_FB_APP_ID=...
VITE_FB_MEASUREMENT_ID=...

### 4. Run in development mode

npm run dev

Author
Larysa Drahuzia
Project created as part of a Fullstack course.
```
