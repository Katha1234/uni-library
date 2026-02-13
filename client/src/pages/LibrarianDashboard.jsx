import React from 'react';
import { Link } from 'react-router-dom';

const LibrarianDashboard = () => {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h1 style={{ color: 'var(--text-main)', fontSize: '2.5rem', marginBottom: '10px' }}>Admin Panel</h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage inventory, students, and transactions.</p>
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>
        
        {/* Card 1: Books */}
        <Link to="/manage-books" style={{ textDecoration: 'none' }}>
          <div className="dashboard-card" style={{ textAlign: 'center', height: '100%' }}>
            <div style={{ fontSize: '3rem', marginBottom: '15px' }}>📚</div>
            <h2 style={{ color: 'var(--text-main)', marginBottom: '10px' }}>Manage Books</h2>
            <p style={{ color: 'var(--text-muted)' }}>Add, update, or remove books from the library inventory.</p>
          </div>
        </Link>

        {/* Card 2: Students */}
        <Link to="/manage-students" style={{ textDecoration: 'none' }}>
          <div className="dashboard-card" style={{ textAlign: 'center', height: '100%' }}>
            <div style={{ fontSize: '3rem', marginBottom: '15px' }}>👥</div>
            <h2 style={{ color: 'var(--text-main)', marginBottom: '10px' }}>Manage Students</h2>
            <p style={{ color: 'var(--text-muted)' }}>View student details and manage access.</p>
          </div>
        </Link>

        {/* Card 3: Transactions */}
        <Link to="/monitor-transactions" style={{ textDecoration: 'none' }}>
          <div className="dashboard-card" style={{ textAlign: 'center', height: '100%' }}>
            <div style={{ fontSize: '3rem', marginBottom: '15px' }}>📊</div>
            <h2 style={{ color: 'var(--text-main)', marginBottom: '10px' }}>Monitor Transactions</h2>
            <p style={{ color: 'var(--text-muted)' }}>Track issued books, due dates, and fines.</p>
          </div>
        </Link>

      </div>
    </div>
  );
};

export default LibrarianDashboard;