import React, { useEffect, useState } from 'react';
import API from '../services/api';

const SearchBooks = () => {
  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    API.get('/books').then(({ data }) => setBooks(data));
  }, []);

  const handleBorrow = async (bookId) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return alert("Please login first");
      const userData = JSON.parse(atob(token.split('.')[1]));
      await API.post('/transactions/issue', { userId: userData.id, bookId });
      alert("📚 Book Borrowed Successfully!");
      const { data } = await API.get('/books'); // Refresh
      setBooks(data);
    } catch (err) {
      alert("Error: " + (err.response?.data?.message || "Could not borrow"));
    }
  };

  const filteredBooks = books.filter(b => 
    b.title.toLowerCase().includes(query.toLowerCase()) || 
    b.author.toLowerCase().includes(query.toLowerCase()) ||
    b.isbn.includes(query)
  );

  return (
    <div className="animate-fade-in" style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px', fontWeight: '800' }}>
        <span style={{ borderBottom: '4px solid #818cf8', paddingBottom: '10px' }}>
          Find & Borrow Books
        </span>
      </h2>
      
      {/* 🔍 Search Input */}
      <input 
        type="text" 
        placeholder="Search by Title, Author, or ISBN..." 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ marginBottom: '40px' }} // CSS handles the rest (glass look)
      />

      {/* 📚 Books Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px' }}>
        {filteredBooks.map(b => (
          <div key={b._id} className="glass-card" style={{ padding: '25px', position: 'relative' }}>
            
            {/* Title & Author */}
            <h3 style={{ margin: '0 0 10px 0', color: '#f8fafc' }}>{b.title}</h3>
            <p style={{ color: '#94a3b8', marginBottom: '15px' }}>By {b.author}</p>
            <p style={{ fontSize: '0.85rem', color: '#64748b' }}>ISBN: {b.isbn}</p>

            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              {/* Availability Badge */}
              <span className={b.availableCopies > 0 ? "badge badge-success" : "badge badge-danger"}>
                {b.availableCopies > 0 ? `${b.availableCopies} Available` : "Out of Stock"}
              </span>

              {/* Borrow Button */}
              {b.availableCopies > 0 && (
                <button 
                  onClick={() => handleBorrow(b._id)} 
                  className="btn btn-primary"
                  style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                  Borrow
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchBooks;