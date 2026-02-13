import React, { useEffect, useState } from 'react';
import API from '../services/api';

const MonitorTransactions = () => {
  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = async () => {
    try {
      const { data } = await API.get('/transactions');
      setTransactions(data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchTransactions(); }, []);

  const handleReturn = async (transactionId) => {
    try {
      await API.post('/transactions/return', { transactionId });
      alert("Book marked as Returned!");
      fetchTransactions();
    } catch (err) { alert("Error processing return"); }
  };

  const calculateFine = (dueDate, status, returnDate) => {
    if (status === 'returned' && !returnDate) return 0;
    const end = returnDate ? new Date(returnDate) : new Date();
    const due = new Date(dueDate);
    const diffTime = end - due;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays * 5 : 0;
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <h2 style={{ color: 'var(--text-main)', marginBottom: '30px', fontWeight: '800' }}>
        📊 Transaction Monitoring
      </h2>

      {/* 📦 Wrap table in a dashboard-card class for consistent styling */}
      <div className="dashboard-card" style={{ overflowX: 'auto', padding: '10px' }}>
        <table>
          <thead>
            <tr>
              <th>Student (Roll No)</th>
              <th>Book Title</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Fine</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(t => {
              const fine = calculateFine(t.dueDate, t.status, t.returnDate);
              return (
                <tr key={t._id}>
                  <td>
                    <div style={{ fontWeight: '600' }}>{t.userId?.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t.userId?.rollNumber}</div>
                  </td>
                  <td>{t.bookId?.title}</td>
                  <td style={{ color: fine > 0 ? 'var(--danger)' : 'var(--text-main)' }}>
                    {new Date(t.dueDate).toLocaleDateString()}
                  </td>
                  <td>
                    <span className={t.status === 'issued' ? 'badge badge-yellow' : 'badge badge-green'}>
                      {t.status}
                    </span>
                  </td>
                  <td>
                    {fine > 0 ? (
                      <span style={{ color: 'var(--danger)', fontWeight: 'bold' }}>₹{fine}</span>
                    ) : (
                      <span style={{ color: 'var(--success)' }}>₹0</span>
                    )}
                  </td>
                  <td>
                    {t.status === 'issued' && (
                      <button 
                        onClick={() => handleReturn(t._id)} 
                        className="btn-primary" 
                        style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                      >
                        Mark Returned
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MonitorTransactions;