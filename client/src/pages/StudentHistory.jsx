import React, { useEffect, useState } from 'react';
import API from '../services/api';
import { Link } from 'react-router-dom';

const StudentHistory = () => {
  const [history, setHistory] = useState([]);
  const [requests, setRequests] = useState([]);
  const [libraryBooks, setLibraryBooks] = useState([]);
  
  const userData = JSON.parse(atob(localStorage.getItem('token').split('.')[1]));

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: transData } = await API.get('/transactions'); 
        const myTransactions = transData.filter(t => (t.userId._id === userData.id) || (t.userId === userData.id));
        setHistory(myTransactions);

        const { data: reqData } = await API.get(`/requests/${userData.id}`);
        setRequests(reqData);

        const { data: bookData } = await API.get('/books');
        setLibraryBooks(bookData);
      } catch (err) { console.error(err); }
    };
    fetchData();
  }, [userData.id]);

  const checkAvailability = (reqTitle) => {
    const found = libraryBooks.find(b => b.title.toLowerCase() === reqTitle.toLowerCase());
    return found ? true : false;
  };

  return (
    <div className="animate-fade-in" style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      
      {/* SECTION 1: BORROWING HISTORY */}
      <h2 style={{ marginBottom: '20px', fontWeight: '800', color: '#818cf8' }}>📜 Borrowing History</h2>
      
      <div className="glass-card" style={{ padding: '10px', overflowX: 'auto' }}>
        <table>
          <thead>
            <tr>
              <th>Book Title</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Fine</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {history.length > 0 ? history.map(t => (
              <tr key={t._id}>
                <td>{t.bookId?.title}</td>
                <td style={{ color: '#f87171' }}>{new Date(t.dueDate).toLocaleDateString()}</td>
                <td>
                  <span className={t.status === 'issued' ? 'badge badge-warning' : 'badge badge-success'}>
                    {t.status}
                  </span>
                </td>
                <td>
                   <span style={{ color: '#f87171' }}>Coming Soon</span>
                </td>
                <td>
                  {t.status === 'issued' ? (
                     <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>Return at Desk</span>
                  ) : (
                     <span style={{ color: '#34d399' }}>✔ Returned</span>
                  )}
                </td>
              </tr>
            )) : (
              <tr><td colSpan="5" style={{ textAlign: 'center', padding: '30px' }}>No history found.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* SECTION 2: REQUESTS */}
      <h2 style={{ marginTop: '50px', marginBottom: '20px', fontWeight: '800', color: '#c084fc' }}>🙋‍♂️ Book Requests</h2>
      
      <div className="glass-card" style={{ padding: '10px', overflowX: 'auto' }}>
        <table>
          <thead>
            <tr>
              <th>Requested Book</th>
              <th>Author</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {requests.length > 0 ? requests.map(r => {
              const isAdded = checkAvailability(r.title);
              return (
                <tr key={r._id}>
                  <td>{r.title}</td>
                  <td>{r.author}</td>
                  <td>
                    {isAdded ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span className="badge badge-success">Available Now!</span>
                        <Link to="/search-books" style={{ color: '#818cf8', textDecoration: 'underline' }}>Go Borrow</Link>
                      </div>
                    ) : (
                      <span className="badge badge-warning">Pending</span>
                    )}
                  </td>
                </tr>
              );
            }) : (
              <tr><td colSpan="3" style={{ textAlign: 'center', padding: '30px' }}>No requests found.</td></tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default StudentHistory;