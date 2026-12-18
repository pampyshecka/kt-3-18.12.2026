class Book {
  constructor(title, author) {
    this.title = title;
    this.author = author;
  }

  getInfo() {
    return `${this.title} by ${this.author}`;
  }

  changeTitle(newTitle) {
    this.title = newTitle;
  }
}

class EBook extends Book {
  constructor(title, author, format) {
    super(title, author);
    this.format = format;
  }

  getFileName() {
    const extension = this.format.startsWith('.') ? this.format : `.${this.format}`;
    return `${this.title}${extension}`;
  }
}

module.exports = { Book, EBook };
