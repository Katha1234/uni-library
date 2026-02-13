import React, { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student',
    department: '',
    year: '',
    rollNumber: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/auth/register', formData);
      alert('Registration Successful! Please Login.');
      navigate('/login');
    } catch (error) {
      alert('Error: ' + (error.response?.data?.message || 'Something went wrong'));
    }
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={{ textAlign: 'center', color: '#2c3e50' }}>Create Account</h2>
        <form onSubmit={handleSubmit}>
          <label style={labelStyle}>Full Name</label>
          <input type="text" name="name" placeholder="John Doe" onChange={handleChange} required style={inputStyle} />

          <label style={labelStyle}>Email Address</label>
          <input type="email" name="email" placeholder="john@university.edu" onChange={handleChange} required style={inputStyle} />

          <label style={labelStyle}>Password</label>
          <input type="password" name="password" placeholder="••••••••" onChange={handleChange} required style={inputStyle} />

          <label style={labelStyle}>User Role</label>
          <select name="role" value={formData.role} onChange={handleChange} style={inputStyle}>
            <option value="student">Student</option>
            <option value="librarian">Librarian</option>
          </select>

          {/* 🎓 Show Student-specific fields only if role is 'student' */}
          {formData.role === 'student' && (
            <div style={studentFieldsStyle}>
              <label style={labelStyle}>Department</label>
              <input type="text" name="department" placeholder="e.g. Computer Science" onChange={handleChange} required style={inputStyle} />
              
              <div style={{ display: 'flex', gap: '10px' }}>
                <div style={{ flex: 1 }}>
                  <label style={labelStyle}>Year</label>
                  <input type="text" name="year" placeholder="e.g. 3rd Year" onChange={handleChange} required style={inputStyle} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={labelStyle}>Roll Number</label>
                  <input type="text" name="rollNumber" placeholder="e.g. CS101" onChange={handleChange} required style={inputStyle} />
                </div>
              </div>
            </div>
          )}

          <button type="submit" style={buttonStyle}>Register</button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '15px', fontSize: '0.9rem' }}>
          Already have an account? <span onClick={() => navigate('/login')} style={{ color: '#3498db', cursor: 'pointer' }}>Login here</span>
        </p>
      </div>
    </div>
  );
};

// Styles
const containerStyle = { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' };
const cardStyle = { width: '100%', maxWidth: '450px', padding: '30px', background: '#fff', borderRadius: '12px', boxShadow: '0 8px 20px rgba(0,0,0,0.1)' };
const labelStyle = { display: 'block', marginBottom: '5px', fontSize: '0.85rem', fontWeight: 'bold', color: '#555' };
const inputStyle = { width: '100%', padding: '10px', marginBottom: '15px', borderRadius: '5px', border: '1px solid #ddd', boxSizing: 'border-box' };
const studentFieldsStyle = { background: '#f8f9fa', padding: '15px', borderRadius: '8px', marginBottom: '15px', border: '1px solid #e9ecef' };
const buttonStyle = { width: '100%', padding: '12px', background: '#2c3e50', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold' };

export default Register;