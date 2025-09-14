# Job Portal Frontend

A complete React frontend application for a Job Portal with Job Seeker, Employer, and Admin modules.

## 🚀 Features

### Job Seeker Features
- User registration and authentication
- Profile management with resume upload
- Job search with advanced filters
- Application tracking and management
- Real-time notifications

### Employer Features
- Employer dashboard with analytics
- Job posting and management
- Candidate application review
- Application status management
- Company profile management

### Admin Features
- Admin dashboard with system overview
- User management (Job Seekers, Employers, Admins)
- Job moderation and approval
- System reports and analytics
- Bulk operations

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.js              # Main navigation component
│   ├── Footer.js              # Footer component
│   ├── JobCard.js             # Job listing card component
│   ├── ResumeUpload.js        # Resume upload component
│   └── NotificationBell.js    # Notification component
├── pages/
│   ├── seeker/
│   │   ├── Register.js        # Job seeker registration
│   │   ├── Login.js           # Job seeker login
│   │   ├── Profile.js         # Profile management
│   │   ├── JobSearch.js       # Job search and listing
│   │   └── Applications.js    # Application tracking
│   ├── employer/
│   │   ├── Dashboard.js       # Employer dashboard
│   │   ├── PostJob.js         # Job posting form
│   │   ├── ManageJobs.js      # Job management
│   │   └── CandidateApplications.js # Application review
│   ├── admin/
│   │   ├── AdminDashboard.js  # Admin dashboard
│   │   ├── ManageUsers.js     # User management
│   │   ├── ManageJobs.js      # Job moderation
│   │   └── Reports.js         # System reports
│   └── Home.js                # Landing page
├── services/
│   ├── api.js                 # Axios configuration
│   ├── userService.js         # User-related API calls
│   ├── jobService.js          # Job-related API calls
│   ├── applicationService.js  # Application-related API calls
│   └── index.js               # Service exports
├── styles/
│   ├── global.css             # Global styles
│   ├── components.css         # Component-specific styles
│   └── pages.css              # Page-specific styles
├── App.js                     # Main app component
└── index.js                   # App entry point
```

## 🛠️ Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=http://localhost:8080/api
```

### Backend Integration
The frontend is configured to work with a Spring Boot backend. Update the API base URL in `src/services/api.js` to match your backend URL.

## 📱 Features Overview

### Authentication & Authorization
- Role-based access control (Job Seeker, Employer, Admin)
- JWT token management
- Protected routes
- Session management

### Job Management
- Job posting with rich text editor
- Job search with multiple filters
- Job status management
- Application tracking

### User Experience
- Responsive design for all devices
- Modern UI with clean aesthetics
- Real-time notifications
- Intuitive navigation

### Admin Panel
- Comprehensive dashboard
- User management with bulk operations
- Job moderation system
- Detailed analytics and reports

## 🎨 Styling

The application uses custom CSS with:
- CSS Grid and Flexbox for layouts
- Responsive design principles
- Consistent color scheme
- Modern UI components
- Mobile-first approach

## 🔌 API Integration

All API calls are centralized in the services folder:
- `userService.js` - User authentication and profile management
- `jobService.js` - Job posting and management
- `applicationService.js` - Application handling

### Mock Data
The application currently uses mock data for development. Replace the mock implementations in the service files with actual API calls to your Spring Boot backend.

## 🚀 Deployment

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Deploy the `build` folder to your hosting service**

## 📋 Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## 🔄 Next Steps

1. **Replace mock data** with real API calls to your Spring Boot backend
2. **Add form validation** using libraries like Formik or React Hook Form
3. **Implement state management** with Redux or Context API if needed
4. **Add unit tests** using Jest and React Testing Library
5. **Add error boundaries** for better error handling
6. **Implement real-time features** using WebSockets

## 📞 Support

For questions or support, please refer to the documentation or contact the development team.

---

**Note:** This is a frontend-only implementation. Make sure to integrate it with your Spring Boot backend for full functionality.
