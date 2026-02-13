import React, { useEffect, useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

const ManageBooks = () => {
  const [books, setBooks] = useState([]);
  const navigate = useNavigate();

  const fetchBooks = async () => {
    try {
      const { data } = await API.get('/books');
      setBooks(data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchBooks(); }, []);

  const deleteBook = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await API.delete(`/books/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      fetchBooks();
    } catch (err) { alert("Error deleting book"); }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h2 style={{ color: 'var(--text-main)', fontWeight: '800' }}>📚 Library Inventory</h2>
        <button onClick={() => navigate('/add-book')} className="btn-primary">
          + Add New Book
        </button>
      </div>

      <div className="dashboard-card" style={{ overflowX: 'auto', padding: '10px' }}>
        <table>
          <thead>
            <tr>
              <th>Book Details</th>
              <th>ISBN</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map(b => (
              <tr key={b._id}>
                <td>
                  <div style={{ fontWeight: '600' }}>{b.title}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{b.author}</div>
                </td>
                <td>{b.isbn}</td>
                <td><span className="badge badge-blue">{b.category}</span></td>
                <td>
                  <span className={b.availableCopies > 0 ? "badge badge-green" : "badge badge-red"}>
                    {b.availableCopies} / {b.totalCopies}
                  </span>
                </td>
                <td>
                  <button onClick={() => deleteBook(b._id)} className="btn-danger" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageBooks;