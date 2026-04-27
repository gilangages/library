const myLibrary = [];
const addNewBook = document.getElementById("add-new-book");
const dialog = document.getElementById("dialog-container");
const bookForm = document.getElementById("book-form");
const cancelBtn = document.getElementById("cancel-btn");
const libraryContainer = document.getElementById("library-container");

addNewBook.addEventListener("click", () => {
  dialog.showModal();
});

cancelBtn.addEventListener("click", () => {
  dialog.close();
  bookForm.reset();
});

bookForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = document.getElementById("pages").value;
  const isRead = document.getElementById("isRead").value;

  addBookToLibrary(title, author, pages, isRead);

  dialog.close();
  bookForm.reset();
});

function updateDisplay() {
  libraryContainer.innerHTML = "";

  myLibrary.forEach((book) => {
    const bookCard = document.createElement("div");
    bookCard.classList.add("book-card");

    bookCard.dataset.id = book.id;

    bookCard.innerHTML = `
    <h3>${book.title}</h3>
    <p>Author: ${book.author}</p>
    <p>Pages: ${book.pages}</p>
    <p>Status: ${book.isRead ? "Done" : "Not done yet"}</p>
    <button class="read">Already Read</button>
    <button class="remove">Remove</button>
    `;

    const readBook = bookCard.querySelector(".read");
    readBook.addEventListener("click", () => toggleReadBook(book.id));

    const remove = bookCard.querySelector(".remove");
    remove.addEventListener("click", () => removeBook(book.id));

    libraryContainer.appendChild(bookCard);
  });
}

function removeBook(id) {
  const index = myLibrary.findIndex((book) => book.id === id);

  if (index !== -1) {
    myLibrary.splice(index, 1);
    updateDisplay();
  }
}

function toggleReadBook(id) {
  const book = myLibrary.find((book) => book.id === id);
  if (book) {
    book.toggleRead();
    updateDisplay();
  }
}

function Book(title, author, pages, isRead) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.isRead = isRead;
}

Book.prototype.toggleRead = function () {
  this.isRead = !this.isRead;
};

function addBookToLibrary(title, author, pages, isRead) {
  const newBook = new Book(title, author, pages, isRead);
  myLibrary.push(newBook);

  updateDisplay();
}

addBookToLibrary("Dilan 1990", "Pidi Baiq", 211, true);
