import React from 'react';
import { Link } from 'react-router-dom';

const StudentDashboard = () => {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h1 style={{ color: 'var(--text-main)', fontSize: '2.5rem', marginBottom: '10px' }}>Student Portal</h1>
        <p style={{ color: 'var(--text-muted)' }}>Access the university library system.</p>
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>
        
        {/* Card 1: Search */}
        <Link to="/search-books" style={{ textDecoration: 'none' }}>
          <div className="dashboard-card" style={{ textAlign: 'center', height: '100%' }}>
            <div style={{ fontSize: '3rem', marginBottom: '15px' }}>🔍</div>
            <h2 style={{ color: 'var(--text-main)', marginBottom: '10px' }}>Search & Borrow</h2>
            <p style={{ color: 'var(--text-muted)' }}>Find books by ISBN or Title and borrow them instantly.</p>
          </div>
        </Link>

        {/* Card 2: History */}
        <Link to="/my-history" style={{ textDecoration: 'none' }}>
          <div className="dashboard-card" style={{ textAlign: 'center', height: '100%' }}>
            <div style={{ fontSize: '3rem', marginBottom: '15px' }}>📜</div>
            <h2 style={{ color: 'var(--text-main)', marginBottom: '10px' }}>My History</h2>
            <p style={{ color: 'var(--text-muted)' }}>View your borrowed books, due dates, and status.</p>
          </div>
        </Link>

        {/* Card 3: Requests */}
        <Link to="/request-book" style={{ textDecoration: 'none' }}>
          <div className="dashboard-card" style={{ textAlign: 'center', height: '100%' }}>
            <div style={{ fontSize: '3rem', marginBottom: '15px' }}>🙋‍♂️</div>
            <h2 style={{ color: 'var(--text-main)', marginBottom: '10px' }}>Request Book</h2>
            <p style={{ color: 'var(--text-muted)' }}>Ask the librarian to procure a new book.</p>
          </div>
        </Link>

      </div>
    </div>
  );
};

export default StudentDashboard;