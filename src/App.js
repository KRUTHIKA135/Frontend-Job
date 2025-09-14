import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

// Job Seeker Pages
import SeekerRegister from './pages/seeker/Register';
import SeekerLogin from './pages/seeker/Login';
import SeekerProfile from './pages/seeker/Profile';
import JobSearch from './pages/seeker/JobSearch';
import Applications from './pages/seeker/Applications';

// Employer Pages
import EmployerDashboard from './pages/employer/Dashboard';
import PostJob from './pages/employer/PostJob';
import ManageJobs from './pages/employer/ManageJobs';
import CandidateApplications from './pages/employer/CandidateApplications';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import AdminManageJobs from './pages/admin/ManageJobs';
import Reports from './pages/admin/Reports';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main className="main-content">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          
          {/* Job Seeker Routes */}
          <Route path="/seeker/register" element={<SeekerRegister />} />
          <Route path="/seeker/login" element={<SeekerLogin />} />
          <Route path="/seeker/profile" element={<SeekerProfile />} />
          <Route path="/seeker/jobs" element={<JobSearch />} />
          <Route path="/seeker/applications" element={<Applications />} />
          
          {/* Employer Routes */}
          <Route path="/employer/dashboard" element={<EmployerDashboard />} />
          <Route path="/employer/post-job" element={<PostJob />} />
          <Route path="/employer/manage-jobs" element={<ManageJobs />} />
          <Route path="/employer/applications" element={<CandidateApplications />} />
          
          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<ManageUsers />} />
          <Route path="/admin/jobs" element={<AdminManageJobs />} />
          <Route path="/admin/reports" element={<Reports />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
