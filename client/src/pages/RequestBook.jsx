import React, { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

const RequestBook = () => {
  const [formData, setFormData] = useState({ title: '', author: '', isbn: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userData = JSON.parse(atob(localStorage.getItem('token').split('.')[1]));
      await API.post('/requests', { ...formData, userId: userData.id });
      alert("Request Submitted!");
      navigate('/student-dashboard');
    } catch (err) { alert("Error"); }
  };

  return (
    <div style={{ maxWidth: '400px', margin: 'auto', padding: '20px' }}>
      <h2>Request New Book</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Book Title" onChange={(e)=>setFormData({...formData, title:e.target.value})} required style={{width:'100%', marginBottom:'10px', padding:'10px'}}/>
        <input type="text" placeholder="Author" onChange={(e)=>setFormData({...formData, author:e.target.value})} required style={{width:'100%', marginBottom:'10px', padding:'10px'}}/>
        <input type="text" placeholder="ISBN (Optional)" onChange={(e)=>setFormData({...formData, isbn:e.target.value})} style={{width:'100%', marginBottom:'10px', padding:'10px'}}/>
        <button type="submit" style={{width:'100%', padding:'10px', background:'#9b59b6', color:'white', border:'none'}}>Submit Request</button>
      </form>
    </div>
  );
};

export default RequestBook;