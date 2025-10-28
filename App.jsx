// File: library-client/src/App.jsx

import React, { useState, useEffect } from 'react';
import * as libraryApi from './api/libraryApi'; // Correctly imports from the new api folder

// Import all necessary components
import LibraryTable from './components/LibraryTable';
import NewBookPanel from './components/NewBookPanel'; // FIX: Added missing import
import BookEditorDialog from './components/BookEditorDialog';
import ConfirmDeleteDialog from './components/ConfirmDeleteDialog';
import './main.css';

function App() {
  const [books, setBooks] = useState([]);
  const [bookToEdit, setBookToEdit] = useState(null); // State to manage the edit modal
  const [bookToDelete, setBookToDelete] = useState(null); // State to manage the delete modal

  // Function to fetch all books from the backend
  const fetchBooks = async () => {
    try {
      const response = await libraryApi.getAllBooks();
      setBooks(response.data);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  // useEffect runs this function once when the app first loads
  useEffect(() => {
    fetchBooks();
  }, []);

  // Handler for adding a new book
  const handleAddBook = async (bookData) => {
    try {
      await libraryApi.addBook(bookData);
      fetchBooks(); // Refresh the book list from the server
    } catch (error)     { console.error("Error adding book:", error);
    }
  };

  // Handler for updating an existing book
  const handleUpdateBook = async (updatedBookData) => {
    try {
      // We use bookToEdit.id because that's the book currently being edited
      await libraryApi.updateBook(bookToEdit._id, updatedBookData);
      setBookToEdit(null); // Close the modal
      fetchBooks(); // Refresh the book list
    } catch (error) {
      console.error("Error updating book:", error);
    }
  };

  // FIX: Define the handler function for deleting a book
  const handleDeleteBook = async () => {
    try {
      // We use bookToDelete._id because that's the book selected for deletion
      await libraryApi.deleteBook(bookToDelete._id);
      setBookToDelete(null); // Close the modal
      fetchBooks(); // Refresh the book list
    } catch (error) {
      console.error("Error deleting book:", error);
    }
  };

  return (
    <div className="app-container">
      <h1>My Library</h1>
      
      {/* FIX: This component is now correctly imported */}
      <NewBookPanel onAddBook={handleAddBook} />
      
      <LibraryTable
        books={books}
        onEdit={(book) => setBookToEdit(book)} // Opens the edit modal
        onDelete={(book) => setBookToDelete(book)} // Opens the delete confirmation modal
      />

      {/* Conditionally render the Edit modal */}
      {bookToEdit && (
        <BookEditorDialog
          book={bookToEdit}
          onSave={handleUpdateBook}
          onClose={() => setBookToEdit(null)}
        />
      )}

      {/* Conditionally render the Delete modal */}
      {bookToDelete && (
        <ConfirmDeleteDialog
          book={bookToDelete}
          onConfirm={handleDeleteBook}
          onClose={() => setBookToDelete(null)}
        />
      )}
    </div>
  );
}

export default App;