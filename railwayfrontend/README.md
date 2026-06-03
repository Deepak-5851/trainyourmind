# TrainYourMind — Railway Recruitment Exam Preparation Platform

A modern, professional React + Vite frontend for the **TrainYourMind** learning platform — built specifically for Railway Recruitment Board (RRB) examination aspirants preparing for RRB NTPC, Group D, ALP, JE, RPF, and more.

---

## 🚂 About the Platform

TrainYourMind is a web-based learning platform designed to support candidates preparing for railway recruitment examinations in an efficient and systematic manner. The platform provides:

- **Syllabus-oriented study materials** aligned with the latest RRB exam patterns
- **CBT-style mock examinations** simulating real exam conditions
- **Video-based learning** resources for visual learners
- **Progress tracking & score analysis** to monitor improvement
- **Self-paced learning** — study at your own convenience and speed

---

## ⚙️ Tech Stack

| Tool | Purpose |
|------|---------|
| **React 18** | UI Library |
| **Vite** | Build tool & dev server |
| **Tailwind CSS** | Styling |
| **React Router v6** | Client-side routing |
| **Axios** | API communication |
| **Recharts** | Progress analytics charts |
| **Lucide React** | Icons |
| **React Hot Toast** | Notifications |

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# Default: VITE_API_URL=http://localhost:8080
```

### 3. Run development server
```bash
npm run dev
# App runs at http://localhost:3000
```

### 4. Build for production
```bash
npm run build
```

> ⚠️ **Make sure your Spring Boot backend is running at `localhost:8080`** before testing authenticated features.

---

## 📄 Pages

| Route | Page | Auth |
|-------|------|------|
| `/` | Home — Landing page with exam info, features, testimonials | Public |
| `/features` | Platform features & pricing plans | Public |
| `/exams` | Detailed info for all railway exams (NTPC, Group D, ALP etc.) | Public |
| `/login` | Login form | Public |
| `/register` | Registration form | Public |
| `/dashboard` | User dashboard with stats, charts, study tips | 🔒 Auth |
| `/study-materials` | Browse & filter syllabus-mapped study materials | 🔒 Auth |
| `/mock-tests` | CBT-style mock tests by exam and subject | 🔒 Auth |
| `/videos` | Video lecture library | 🔒 Auth |
| `/progress` | Analytics — score trend, subject accuracy, study hours | 🔒 Auth |
| `/bookmarks` | Saved materials | 🔒 Auth |
| `/achievements` | Badge & achievement system | 🔒 Auth |
| `/profile` | Edit profile & exam preferences | 🔒 Auth |
| `/settings` | Account settings | 🔒 Auth |

---

## 🎨 Design System

| Element | Value |
|---------|-------|
| **Theme** | Light cream background (`#fffbf5`) |
| **Primary Color** | Saffron Orange `#f97316` |
| **Secondary Color** | Navy Blue `#1e3a8a` |
| **Display Font** | Playfair Display (serif) |
| **Body Font** | Plus Jakarta Sans |
| **Mono Font** | JetBrains Mono |

The color palette is inspired by the Indian railway aesthetic — saffron orange and navy blue — evoking trust, energy, and the spirit of India's railway network.

---

## 🔗 Backend API Endpoints

| Feature | Method | Endpoint |
|---------|--------|---------|
| Login | POST | `/api/auth/login` |
| Register | POST | `/api/auth/register` |
| Logout | POST | `/api/auth/logout` |
| Study Materials | GET | `/api/study-materials` |
| Search Materials | GET | `/api/study-materials/search?keyword=` |
| Category Filter | GET | `/api/study-materials/category/{id}` |
| Mock Tests | GET | `/api/tests` |
| Dashboard | GET | `/api/dashboard` |
| Progress | GET | `/api/progress` |

---

## 📁 Project Structure

```
src/
├── components/
│   └── layout/
│       ├── Navbar.jsx        # Top navigation bar
│       ├── Sidebar.jsx       # Dashboard sidebar
│       ├── Footer.jsx        # Site footer
│       └── Layouts.jsx       # PublicLayout + DashboardLayout
├── context/
│   └── AuthContext.jsx       # JWT auth state management
├── pages/
│   ├── HomePage.jsx          # Landing page
│   ├── FeaturesPage.jsx      # Features & pricing
│   ├── ExamsPage.jsx         # All railway exams info
│   ├── AuthPages.jsx         # Login + Register
│   ├── DashboardPage.jsx     # Main dashboard
│   ├── StudyMaterialsPage.jsx# Study library
│   ├── MockTestsPage.jsx     # Test center
│   └── OtherPages.jsx        # Progress, Profile, Achievements etc.
├── services/
│   └── api.js                # Axios + all API service functions
├── App.jsx                   # Router configuration
├── main.jsx                  # React entry point
└── index.css                 # Tailwind + global design system
```

---

## 🚂 Exam Coverage

- **RRB NTPC** — Non-Technical Popular Categories (35,000+ vacancies)
- **RRB Group D** — Level 1 Posts (1,03,769+ vacancies)
- **RRB ALP** — Assistant Loco Pilot & Technician
- **RRB JE** — Junior Engineer
- **RPF** — Railway Protection Force
- **RRB MI** — Ministerial & Isolated Categories

---

*Built for the millions of railway aspirants across India. 🇮🇳*
