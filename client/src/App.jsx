import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';

// Auth Pages
import Login from './pages/Login';
import Register from './pages/Register';

// 👨‍🏫 Librarian Pages
import LibrarianDashboard from './pages/LibrarianDashboard';
import ManageBooks from './pages/ManageBooks';
import AddBook from './pages/AddBook';
import ManageStudents from './pages/ManageStudents';
import MonitorTransactions from './pages/MonitorTransactions';

// 🎓 Student Pages
import StudentDashboard from './pages/StudentDashboard';
import SearchBooks from './pages/SearchBooks'; 
import StudentHistory from './pages/StudentHistory'; 
import RequestBook from './pages/RequestBook'; 

// Shared/General Pages
import Dashboard from './pages/Dashboard'; 

// Navigation Component
const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('user'); 
    navigate('/login');
  };

  return (
    <nav>
      {/* 🌟 Logo Section */}
      <div style={{ fontSize: '1.5rem', fontWeight: '800', letterSpacing: '0.5px' }}>
        <Link to="/" style={{ 
          textDecoration: 'none',
          background: 'linear-gradient(to right, #818cf8, #c084fc)', // Indigo to Purple Gradient
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          📚 UniLibrary
        </Link>
      </div>
      
      {/* 🧭 Links Section */}
      <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
        {!token ? (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="nav-link">Register</Link>
          </>
        ) : (
          <>
            {/* 🎓 Student Navigation */}
            {role === 'student' && (
              <Link to="/student-dashboard" className="nav-link" style={{ color: '#818cf8' }}>
                My Dashboard
              </Link>
            )}

            {/* 👨‍🏫 Librarian Navigation */}
            {role === 'librarian' && (
              <Link to="/librarian-dashboard" className="nav-link" style={{ color: '#34d399' }}>
                Admin Panel
              </Link>
            )}

            {/* User Controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginLeft: '10px' }}>
              <span style={roleBadgeStyle}>{role}</span>
              <button onClick={handleLogout} className="btn-danger" style={{ padding: '6px 12px', fontSize: '0.85rem' }}>
                Logout
              </button>
            </div>
          </>
        )}
      </div>
    </nav>
  );
};

// Main App Component
function App() {
  return (
    <Router>
      <Navbar />
      {/* Removed the white background and padding here.
         We let the 'body' background (from index.css) show through! 
      */}
      <div style={{ padding: '40px 20px', minHeight: '90vh' }}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* 🎓 Student Routes */}
          <Route path="/student-dashboard" element={<StudentDashboard />} />
          <Route path="/search-books" element={<SearchBooks />} />
          <Route path="/my-history" element={<StudentHistory />} />
          <Route path="/request-book" element={<RequestBook />} />

          {/* 👨‍🏫 Librarian / Admin Routes */}
          <Route path="/librarian-dashboard" element={<LibrarianDashboard />} />
          <Route path="/manage-books" element={<ManageBooks />} />
          <Route path="/add-book" element={<AddBook />} />
          <Route path="/manage-students" element={<ManageStudents />} />
          <Route path="/monitor-transactions" element={<MonitorTransactions />} />
        </Routes>
      </div>
    </Router>
  );
}

// 🎨 Minimal Inline Styles (Most styling is now in index.css)
const roleBadgeStyle = {
  fontSize: '0.7rem',
  background: 'rgba(255, 255, 255, 0.1)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  padding: '4px 10px',
  borderRadius: '20px',
  textTransform: 'uppercase',
  color: '#cbd5e1', // Slate 300
  letterSpacing: '1px'
};

export default App;