# Disaster Preparedness and Response Education System

## 🛡️ Overview

An MVP web application designed to educate students and staff in schools/colleges about disaster preparedness and response. This system addresses the critical need for structured disaster management education in Indian educational institutions.

**Problem Statement:** Schools and colleges in India often lack proper disaster preparedness training and digital tools for conducting safety drills, leaving students vulnerable during emergencies.

## 🎯 Key Features

### For Students & Teachers
- **📚 Interactive Learning Modules** - Region-specific disaster education content for Indian contexts
- **🚨 Virtual Safety Drills** - Practice earthquake, fire, and flood response procedures
- **📞 Emergency Contacts** - Quick access to national emergency helplines (112, 101, 108, etc.)
- **📊 Progress Tracking** - Monitor learning progress and drill completion scores
- **🗺️ Region-Specific Content** - Focused on disasters common to different Indian regions

### Disaster Types Covered
- 🏚️ **Earthquakes** (North India/Himalayan regions)
- 🌊 **Floods** (Coastal areas and river plains)
- 🔥 **Fire Safety** (All regions)
- 🌀 **Cyclones** (Eastern coast/Bay of Bengal)

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)
- Modern web browser (Chrome, Firefox, Edge, Safari)

### Installation

1. **Clone or download the project**
   ```bash
   cd disaster-prep-edu-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the application**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:5000`

## 📁 Project Structure

```
disaster-prep-edu-system/
│
├── backend/
│   └── server.js         # Express server with API endpoints
│
├── frontend/
│   ├── index.html        # Main HTML file
│   ├── app.js           # Frontend JavaScript logic
│   └── styles.css       # CSS styling
│
├── database/
│   └── disaster_edu.db  # SQLite database (auto-created)
│
├── package.json         # Node.js dependencies
└── README.md           # This file
```

## 💻 Technology Stack

- **Backend:** Node.js, Express.js
- **Database:** SQLite3 (lightweight, no setup required)
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Deployment Ready:** Can be easily deployed to any Node.js hosting service

## 🎮 How to Use

### 1. First Time Setup
- Click on **Profile** in the navigation
- Register your details (Name, Email, Role, School/College)
- Your profile is saved locally and to the database

### 2. Learning About Disasters
- Navigate to **Learn** section
- Browse disaster types specific to Indian regions
- Click "Learn More" to view detailed safety information
- Study the Do's and Don'ts for each disaster type

### 3. Practicing Drills
- Go to **Drills** section
- Choose from available safety drills:
  - Earthquake Safety Drill (60 seconds)
  - Fire Evacuation Drill (180 seconds)
  - Flood Response Drill (120 seconds)
- Click "Start Drill" and follow the instructions
- Complete the drill and receive a score based on your performance

### 4. Emergency Contacts
- Access the **Emergency** section for quick reference
- Save these numbers in your phone:
  - National Emergency: 112
  - Fire: 101
  - Police: 100
  - Ambulance: 108
  - NDMA: 1078

### 5. Track Progress
- View your **Dashboard** to see:
  - Number of drills completed
  - Average safety score
  - Recent activity
  - Quick action buttons

## 🔧 API Endpoints

The backend provides the following REST API endpoints:

- `GET /api/disasters` - Get all disaster information
- `GET /api/disasters/:id` - Get specific disaster details
- `GET /api/drills` - Get all available drills
- `GET /api/emergency-contacts` - Get emergency contact numbers
- `POST /api/users/register` - Register a new user
- `POST /api/drills/complete` - Record drill completion
- `GET /api/users/:userId/progress` - Get user progress

## 📈 Future Enhancements

This is an MVP version. Potential future features include:

1. **Gamification**
   - Badges and achievements
   - Leaderboards for schools
   - Points system

2. **Advanced Features**
   - Real-time disaster alerts
   - AR/VR drill simulations
   - Multi-language support (Hindi, regional languages)
   - Mobile app version

3. **Administrative Tools**
   - School admin dashboard
   - Drill scheduling system
   - Analytics and reporting
   - Bulk user management

4. **Content Expansion**
   - More disaster types (landslides, tsunamis)
   - Video tutorials
   - Interactive quizzes
   - Downloadable resources

## 🤝 Stakeholders

- **Primary Users:** Students (K-12 and higher education)
- **Secondary Users:** Teachers, School administrators
- **Beneficiaries:** Parents, Local communities
- **Partners:** NDMA, State Disaster Management Authorities, Education Ministry

## 📞 Support

For any issues or questions regarding this MVP:
- Check the browser console for error messages
- Ensure Node.js and npm are properly installed
- Verify all dependencies are installed (`npm install`)
- Try clearing browser cache and localStorage

## 📜 License

This project is developed as an MVP for the Government of Punjab's Department of Higher Education.

## 🙏 Acknowledgments

- National Disaster Management Authority (NDMA) for guidelines
- Government of Punjab for the initiative
- All educators working towards safer schools

---

**Remember:** In case of actual emergency, always follow your institution's official emergency procedures and contact local authorities immediately.

**Stay Safe, Stay Prepared! 🛡️**
