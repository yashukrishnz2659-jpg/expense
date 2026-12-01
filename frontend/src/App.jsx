import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api/expenses';

const CATEGORIES = ['Food', 'Bills', 'Entertainment', 'Other'];
const EMPTY_FORM = { title: '', amount: '', category: 'Food', date: '' };

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState('All');
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await axios.get(API_URL);
      setExpenses(res.data);
      setError('');
    } catch (err) {
      setError('Could not load expenses. Is the backend running on port 5000?');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || form.amount === '') return;
    if (Number(form.amount) < 0) {
      setError('Amount cannot be negative.');
      return;
    }

    const payload = {
      ...form,
      title: form.title.trim(),
      amount: Number(form.amount),
      date: form.date || new Date().toISOString().split('T')[0],
    };

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, payload);
        setEditingId(null);
      } else {
        await axios.post(API_URL, payload);
      }
      setForm(EMPTY_FORM);
      setError('');
      fetchExpenses();
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong saving.');
    }
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title,
      amount: item.amount,
      category: item.category,
      date: item.date ? item.date.split('T')[0] : '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this expense?')) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      if (editingId === id) handleCancelEdit();
      fetchExpenses();
    } catch (err) {
      setError('Could not delete the expense.');
    }
  };

  const filtered =
    filter === 'All'
      ? expenses
      : expenses.filter((item) => item.category === filter);

  const totalAmount = filtered.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="container">
      <h1>Expense &amp; Subscription Tracker</h1>

      <div className="total-card">
        <span>Total ({filter})</span>
        <strong>${totalAmount.toFixed(2)}</strong>
      </div>

      {error && <div className="error">{error}</div>}

      <form onSubmit={handleSubmit} className="form">
        <input
          placeholder="Title (e.g., Netflix, Groceries)"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <input
          type="number"
          min="0"
          step="0.01"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          required
        />
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />
        <div className="form-buttons">
          <button type="submit" className="btn primary">
            {editingId ? 'Update Expense' : 'Add Expense'}
          </button>
          {editingId && (
            <button type="button" className="btn" onClick={handleCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="filter">
        <label>Filter by Category: </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <ul className="list">
        {filtered.length === 0 && <li className="empty">No expenses yet.</li>}
        {filtered.map((item) => (
          <li key={item._id} className="item">
            <div className="item-top">
              <strong>{item.title}</strong>
              <span className={`badge ${item.category}`}>{item.category}</span>
            </div>
            <div className="amount">${item.amount.toFixed(2)}</div>
            <div className="date">
              Date: {new Date(item.date).toLocaleDateString()}
            </div>
            <div className="actions">
              <button className="btn" onClick={() => handleEdit(item)}>
                Edit
              </button>
              <button className="btn danger" onClick={() => handleDelete(item._id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
