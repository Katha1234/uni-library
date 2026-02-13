import React, { useEffect, useState } from 'react';
import API from '../services/api';

const ManageStudents = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const { data } = await API.get('/auth/users');
        setStudents(data);
      } catch (err) { console.error(err); }
    };
    fetchStudents();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: '#2c3e50', marginBottom: '20px' }}>👨‍🎓 Student Management & Book Status</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#1a2f58', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <thead>
          <tr style={{ background: '#34495e', color: 'white' }}>
            <th style={tdStyle}>Roll No</th>
            <th style={tdStyle}>Name</th>
            <th style={tdStyle}>Email</th>
            <th style={tdStyle}>Books History / Status</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s._id} style={{ borderBottom: '1px solid #d02a2a' }}>
              <td style={tdStyle}>{s.rollNumber || 'N/A'}</td>
              <td style={tdStyle}><strong>{s.name}</strong></td>
              <td style={tdStyle}>{s.email}</td>
              <td style={tdStyle}>
                {s.borrowedBooks && s.borrowedBooks.length > 0 ? (
                  <ul style={{ paddingLeft: '20px', margin: 0 }}>
                    {s.borrowedBooks.map((t, index) => (
                      <li key={index} style={{ marginBottom: '8px', fontSize: '0.9rem' }}>
                        <span style={{ fontWeight: 'bold' }}>{t.bookId?.title || "Unknown Book"}</span> 
                        <span style={statusBadge(t.status)}> {t.status.toUpperCase()}</span>
                        <div style={{ fontSize: '0.75rem', color: '#b32727', marginTop: '2px' }}>
                          Due: {new Date(t.dueDate).toLocaleDateString()}
                          {t.returnDate && ` | Returned: ${new Date(t.returnDate).toLocaleDateString()}`}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span style={{ color: '#1c860400', fontStyle: 'italic' }}>No books borrowed</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Conditional Styling for Status Badge
const statusBadge = (status) => ({
  marginLeft: '10px',
  padding: '2px 8px',
  borderRadius: '4px',
  fontSize: '0.7rem',
  color: 'black',
  fontWeight: 'bold',
  background: status === 'issued' ? '#e67e22' : '#27ae60' // Orange for Issued, Green for Returned
});

const tdStyle = { padding: '15px', textAlign: 'left', border: '1px solid #dfc9c9' };

export default ManageStudents;