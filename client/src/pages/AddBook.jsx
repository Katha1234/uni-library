import React, { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

const AddBook = () => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    category: '',
    totalCopies: 1,
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Send data to backend with the Auth Token
      await API.post('/books', formData, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      alert('Book Added Successfully!');
      navigate('/manage-books'); // 👈 Redirects to Inventory View
    } catch (error) {
      alert('Error: ' + (error.response?.data?.message || 'Failed to add book'));
    }
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ color: '#2c3e50', marginBottom: '20px' }}>📖 Add New Book</h2>
      <form onSubmit={handleSubmit} style={formStyle}>
        
        <div style={inputGroup}>
          <label>Book Title</label>
          <input type="text" name="title" placeholder="e.g. Introduction to Algorithms" onChange={handleChange} required style={inputStyle} />
        </div>

        <div style={inputGroup}>
          <label>Author</label>
          <input type="text" name="author" placeholder="e.g. Thomas H. Cormen" onChange={handleChange} required style={inputStyle} />
        </div>

        <div style={inputGroup}>
          <label>ISBN Number</label>
          <input type="text" name="isbn" placeholder="e.g. 978-0262033848" onChange={handleChange} required style={inputStyle} />
        </div>

        <div style={{ display: 'flex', gap: '15px' }}>
          <div style={{ flex: 1 }}>
            <label>Category</label>
            <input type="text" name="category" placeholder="e.g. Computer Science" onChange={handleChange} required style={inputStyle} />
          </div>
          <div style={{ flex: 1 }}>
            <label>Total Copies</label>
            <input type="number" name="totalCopies" min="1" placeholder="e.g. 5" onChange={handleChange} required style={inputStyle} />
          </div>
        </div>

        <button type="submit" style={buttonStyle}>Add Book to Library</button>
      </form>
    </div>
  );
};

// 🎨 Styles
const containerStyle = { maxWidth: '500px', margin: '50px auto', padding: '30px', background: 'white', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' };
const formStyle = { display: 'flex', flexDirection: 'column', gap: '15px' };
const inputGroup = { display: 'flex', flexDirection: 'column', gap: '5px' };
const inputStyle = { padding: '10px', border: '1px solid #ccc', borderRadius: '5px', fontSize: '1rem' };
const buttonStyle = { padding: '12px', background: '#2c3e50', color: 'white', border: 'none', borderRadius: '5px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' };

export default AddBook;