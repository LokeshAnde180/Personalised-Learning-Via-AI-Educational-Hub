# EduMorph AI - Student Portal System

## Overview
A comprehensive learning platform with three distinct portals: **Student**, **Admin**, and **Instructor**.

---

## 🎓 Student Portal

### Features
- **Dashboard** - Personalized learning overview with progress tracking
- **Course Browser** - Browse and enroll in courses by category
- **Course Details** - Detailed course content with theory, videos, and assessments
- **AI Tutor Chatbot** - Get instant help with learning questions
- **Recommendations** - AI-powered course recommendations based on your progress
- **Progress Tracking** - Track completion and performance across all enrolled courses
- **Concept Performance** - See which concepts you excel at and which need improvement

### Navigation
- Dashboard (`/student`)
- Courses (`/student/courses`)
- Recommendations (`/student/recommendations`)
- AI Tutor (`/student/chatbot`)

### Key Features
- Modern, responsive UI with glassmorphism effects
- Real-time progress tracking
- Category-based course filtering
- Performance analytics
- Interactive course cards with hover effects

---

## ⚙️ Admin Portal

### Features
- **Dashboard** - System overview with AI model status
- **CSV Import** - Upload course data from CSV files
- **Course Management** - View and delete courses
- **AI Model Training** - Train and monitor the recommendation AI model
- **User Management** - View all users and manage accounts

### Navigation
- Dashboard (`/admin`)
- CSV Import (`/admin/import`)
- Courses (`/admin/courses`)
- AI Model (`/admin/model`)
- User Management (`/admin/users`)

### Key Features
- System-wide analytics
- Bulk course import from CSV
- AI model training interface
- User account management
- Real-time status monitoring

---

## 👨‍🏫 Instructor Portal

### Features
- **Dashboard** - Performance analytics overview
- **Student Performance** - Track all students' progress and completion rates
- **Course Analytics** - View course effectiveness and engagement metrics
- **Progress Monitoring** - Monitor student enrollments and completions

### Navigation
- Dashboard (`/instructor`)

### Key Features
- Student performance tables
- Average progress tracking
- Enrollment statistics
- Course effectiveness metrics
- AI model accuracy monitoring

---

## 🎨 Design System

### Color Themes
- **Student Portal**: Purple/Indigo gradient theme
- **Admin Portal**: Red/Crimson gradient theme  
- **Instructor Portal**: Orange/Amber gradient theme

### UI Components
- Modern card-based layouts
- Glassmorphism effects
- Smooth animations and transitions
- Responsive grid systems
- Interactive hover states

---

## 🔐 Authentication

### Login Credentials (Default)
| Role | Email | Password |
|------|-------|----------|
| Student | student@edumorph.ai | password |
| Admin | admin@edumorph.ai | password |
| Instructor | instructor@edumorph.ai | password |

### Role-Based Access
- Students can only access student portal routes
- Admins can access admin portal routes
- Instructors can access instructor portal routes
- Admins can also access instructor portal

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MySQL 8
- Java 17
- Python 3.10+

### Running the Application

1. **Backend (Spring Boot)** - Port 8080
```bash
cd backend/springboot-api
mvn spring-boot:run
```

2. **AI Engine (Python FastAPI)** - Port 8000
```bash
cd backend/ai-engine
pip install -r requirements.txt
uvicorn app:app --host 0.0.0.0 --port 8000
```

3. **Frontend (React + Vite)** - Port 5173
```bash
cd frontend
npm install
npm run dev
```

### Access the Application
Open `http://localhost:5173` in your browser

---

## 📱 Responsive Design

All portals are fully responsive and work on:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (< 768px)

---

## 🎯 Key Features Summary

### Student Portal
✅ Course browsing and enrollment  
✅ Progress tracking  
✅ AI-powered recommendations  
✅ Interactive chatbot tutor  
✅ Performance analytics  
✅ Concept-based learning insights  

### Admin Portal
✅ System dashboard  
✅ CSV course import  
✅ Course management  
✅ AI model training  
✅ User management  
✅ Real-time status monitoring  

### Instructor Portal
✅ Student performance tracking  
✅ Course analytics  
✅ Enrollment statistics  
✅ Progress monitoring  
✅ Engagement metrics  

---

## 📚 Technology Stack

- **Frontend**: React 18, React Router, Vite
- **Backend**: Spring Boot, MySQL
- **AI Engine**: Python FastAPI, scikit-learn
- **Styling**: Modern CSS with CSS Variables
- **Authentication**: JWT tokens

---

## 🎨 UI/UX Highlights

- **Modern Design**: Clean, professional interface inspired by leading learning platforms
- **Smooth Animations**: Fade-in, slide, and hover effects throughout
- **Glassmorphism**: Modern frosted glass effects on headers and cards
- **Gradient Themes**: Distinct color schemes for each portal
- **Responsive Layouts**: Adaptive grid systems for all screen sizes
- **Interactive Elements**: Hover states, transitions, and feedback on all actions

---

## 🔄 Data Flow

1. **Student Actions** → Tracked as events → Stored in database
2. **Admin Imports** → CSV data → Database → Available to students
3. **AI Training** → Uses course data + interactions → Generates recommendations
4. **Instructor Analytics** → Aggregates student data → Performance insights

---

## 📝 Notes

- All portals share the same authentication system
- Progress is synced between frontend and backend
- AI recommendations improve with more user interactions
- Course categories are filtered (CSE, AIML, ECE, Mechanical, Civil, Management)
- Some categories (CSE, Mechanical) are limited to 7 courses each

---

## 🎉 Ready to Use!

All three portals are fully functional and ready for use. Simply start the backend services and frontend, then log in with the appropriate credentials to access each portal.
