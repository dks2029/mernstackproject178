// src/components/ConfirmDeleteDialog.jsx
import React from 'react';

function ConfirmDeleteDialog({ book, onConfirm, onClose }) {
  return (
    <div className="dialog-overlay">
      <div className="dialog">
        <h2>Confirm Delete</h2>
        <p>Are you sure you want to delete "{book.title}"?</p>
        <div className="dialog-actions">
          <button onClick={onConfirm} className="delete-button">Delete</button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDeleteDialog;