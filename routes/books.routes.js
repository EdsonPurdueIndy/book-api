const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.middleware');
const booksService = require('../services/books.service');

router.use(auth);

/**
 * GET /books
 * Optional filters via query params
 */
router.get('/', (req, res) => {
  const books = booksService.getBooks(req.query);
  res.json(books);
});

/**
 * GET /books/:id
 */
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!req.params.id || isNaN(id)) {
    return res.status(400).json({ error: 'Invalid ID' });
  }

  const book = booksService.getBookById(id);

  if (!book) {
    return res.status(404).json(null);
  }

  res.json(book);
});

/**
 * POST /books
 */
router.post('/', (req, res) => {
  const { title, author, publish_date } = req.body;

  if (!title || !author) {
    return res.status(400).json({ error: 'Title and author are required' });
  }

  const newBook = booksService.createBook({
    title,
    author,
    publish_date
  });

  res.status(201).json(newBook);
});

/**
 * PUT /books/:id
 */
router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const { title, author, publish_date } = req.body;

  if (!req.params.id || isNaN(id) || !title || !author) {
    return res.status(400).json({ error: 'Invalid data' });
  }

  const updatedBook = booksService.updateBook(id, {
    title,
    author,
    publish_date
  });

  if (!updatedBook) {
    return res.status(404).json({ error: 'Book not found' });
  }

  res.json(updatedBook);
});

/**
 * DELETE /books/:id
 */
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!req.params.id || isNaN(id)) {
    return res.status(400).json({ error: 'Invalid ID' });
  }

  const deleted = booksService.deleteBook(id);

  if (!deleted) {
    return res.status(404).json({ error: 'Book not found' });
  }

  res.json(deleted);
});

module.exports = router;
