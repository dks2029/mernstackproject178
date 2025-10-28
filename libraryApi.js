// File: library-client/src/api/libraryApi.js

import axios from 'axios';

// The URL of your running backend server
const API_URL = 'http://localhost:5000/api/books';

// Functions to interact with the API endpoints

export const getAllBooks = () => {
  return axios.get(API_URL);
};

export const addBook = (newBook) => {
  return axios.post(API_URL, newBook);
};

export const updateBook = (id, updatedBook) => {
  return axios.put(`${API_URL}/${id}`, updatedBook);
};

export const deleteBook = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};