import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'

import DashboardPage from './pages/DashboardPage.jsx'
import JobsPage from './pages/JobsPage.jsx'
import AnalyticsPage from './pages/AnalyticsPage.jsx'
import JobDetailsPage from './pages/JobDetailsPage.jsx'
import JobFormPage from './pages/JobFormPage.jsx'
import EditJobPage from './pages/EditJobPage.jsx'




function App() {

  return (
    <>
      <div>
        <nav className="navbar">
          <h2 className="logo">Job Tracker</h2>
          <div className="nav-links">
            <Link to="/">Dashboard</Link>
            <Link to="/jobs">Jobs</Link>
            <Link to="/analytics">Analytics</Link>
            <Link to="/jobs/new">Add Job</Link>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/jobs/new" element={<JobFormPage />} />
          <Route path="/jobs/:id" element={<JobDetailsPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/jobs/:id/edit" element={<EditJobPage />} />
        </Routes>

      </div>
    </>
  )
}

export default App
