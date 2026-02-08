let books = [
  {
    id: 1,
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J.K. Rowling",
    publish_date: "1997-06-26"
  },
  {
    id: 2,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    publish_date: "1937-09-21"
  }
];

let nextId = 3;

// GET ALL (with optional filters)
function getBooks(filters) {
  let result = books;

  Object.keys(filters).forEach(key => {
    result = result.filter(b =>
      b[key]?.toString().toLowerCase().includes(filters[key].toLowerCase())
    );
  });

  return result;
}

// GET BY ID
function getBookById(id) {
  return books.find(b => b.id === id) || null;
}

// CREATE
function createBook(book) {
  const newBook = {
    id: nextId++,
    ...book
  };
  books.push(newBook);
  return newBook;
}

// UPDATE
function updateBook(id, data) {
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return null;

  books[index] = { id, ...data };
  return books[index];
}

// DELETE
function deleteBook(id) {
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return null;

  return books.splice(index, 1)[0];
}

module.exports = {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
};
