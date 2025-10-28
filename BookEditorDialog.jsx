// src/components/BookEditorDialog.jsx
import React, { useState, useEffect } from 'react';

function BookEditorDialog({ book, onSave, onClose }) {
  const [formData, setFormData] = useState({ title: '', author: '' });

  useEffect(() => {
    if (book) {
      setFormData({ title: book.title, author: book.author });
    }
  }, [book]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    onSave(formData);
  };

  return (
    <div className="dialog-overlay">
      <div className="dialog">
        <h2>Edit Book</h2>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
        />
        <input
          type="text"
          name="author"
          value={formData.author}
          onChange={handleChange}
        />
        <div className="dialog-actions">
          <button onClick={handleSave}>Save</button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default BookEditorDialog;