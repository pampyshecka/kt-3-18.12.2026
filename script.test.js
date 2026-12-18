const test = require('node:test');
const assert = require('node:assert/strict');
const { Book, EBook } = require('./script');

test('Book stores its title and author and returns book information', () => {
  const book = new Book('Dune', 'Frank Herbert');

  assert.equal(book.title, 'Dune');
  assert.equal(book.author, 'Frank Herbert');
  assert.equal(book.getInfo(), 'Dune by Frank Herbert');
});

test('Book.changeTitle updates the title', () => {
  const book = new Book('Old title', 'A. Writer');

  book.changeTitle('New title');

  assert.equal(book.title, 'New title');
  assert.equal(book.getInfo(), 'New title by A. Writer');
});

test('EBook inherits Book behavior and stores its format', () => {
  const ebook = new EBook('Dune', 'Frank Herbert', 'epub');

  assert.ok(ebook instanceof Book);
  assert.equal(ebook.format, 'epub');
  assert.equal(ebook.getInfo(), 'Dune by Frank Herbert');
});

test('EBook.getFileName includes the file format', () => {
  const ebook = new EBook('Dune', 'Frank Herbert', 'epub');

  assert.equal(ebook.getFileName(), 'Dune.epub');
});

test('EBook.getFileName accepts formats that already include a dot', () => {
  const ebook = new EBook('Dune', 'Frank Herbert', '.pdf');

  assert.equal(ebook.getFileName(), 'Dune.pdf');
});
