import React, { useEffect, useState } from 'react';
import API from '../services/api';

const Dashboard = () => {
  const [books, setBooks] = useState([]);
  const role = localStorage.getItem('role');

  const fetchBooks = async () => {
    try {
      const { data } = await API.get('/books');
      setBooks(data);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleBorrow = async (bookId) => {
    try {
      // For this prototype, we'll get the user ID from the token data or assume the backend handles 'req.user'
      // Since we haven't built 'authMiddleware' yet, we will send the user info from localStorage
      // In a real app, the backend gets this from the JWT token automatically.
      
      const userData = JSON.parse(atob(localStorage.getItem('token').split('.')[1]));
      const userId = userData.id;

      await API.post('/transactions/issue', { userId, bookId });
      alert("Book Borrowed Successfully!");
      fetchBooks(); // Refresh the list to see updated counts
    } catch (error) {
      alert(error.response?.data?.message || "Login first to borrow books!");
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>📚 Available Books</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        {books.map((book) => (
          <div key={book._id} style={cardStyle}>
            <h3>{book.title}</h3>
            <p><strong>Author:</strong> {book.author}</p>
            <p><strong>Category:</strong> {book.category}</p>
            <p><strong>Status:</strong> {book.availableCopies > 0 ? "✅ Available" : "❌ Out of Stock"}</p>
            <p>Count: {book.availableCopies} left</p>
            
            {/* 📖 Only show Borrow button for Students and if book is available */}
            {role === 'student' && book.availableCopies > 0 && (
              <button 
                onClick={() => handleBorrow(book._id)}
                style={borrowButtonStyle}
              >
                Borrow Book
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const cardStyle = {
  border: '1px solid #ddd',
  padding: '15px',
  borderRadius: '8px',
  background: '#fff',
  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
};

const borrowButtonStyle = {
  background: '#007bff',
  color: 'white',
  border: 'none',
  padding: '10px',
  borderRadius: '5px',
  cursor: 'pointer',
  width: '100%',
  marginTop: '10px'
};

export default Dashboard;