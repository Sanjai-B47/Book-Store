const books = [
  { title: "The Midnight Library", author: "Matt Haig", price: 16.99, category: "Fiction", color: "#375978", accent: "A NOVEL", ornament: "✳", tag: "Reader favorite" },
  { title: "Project Hail Mary", author: "Andy Weir", price: 18.50, category: "Science", color: "#c27a54", accent: "A NOVEL", ornament: "◉", tag: "Staff pick" },
  { title: "The Creative Act", author: "Rick Rubin", price: 21.00, category: "Biography", color: "#b69b54", accent: "A WAY OF BEING", ornament: "✴", tag: "" },
  { title: "Tomorrow, and Tomorrow, and Tomorrow", author: "Gabrielle Zevin", price: 17.25, category: "Fiction", color: "#71928c", accent: "A NOVEL", ornament: "✳", tag: "" },
  { title: "A Brief History of Time", author: "Stephen Hawking", price: 14.99, category: "Science", color: "#555b85", accent: "FROM THE BIG BANG", ornament: "☼", tag: "" },
  { title: "The Innovators", author: "Walter Isaacson", price: 19.50, category: "Technology", color: "#4b6870", accent: "HOW A GROUP OF HACKERS", ornament: "⌘", tag: "Staff pick" },
  { title: "Educated", author: "Tara Westover", price: 15.75, category: "Biography", color: "#867e68", accent: "A MEMOIR", ornament: "✴", tag: "" },
  { title: "The Code Breaker", author: "Walter Isaacson", price: 20.00, category: "Technology", color: "#a8594d", accent: "JENNIFER DOUDNA", ornament: "⌘", tag: "" },
  { title: "The Silk Roads", author: "Peter Frankopan", price: 18.99, category: "History", color: "#8a5942", accent: "A NEW HISTORY", ornament: "⌛", tag: "New category" },
  { title: "The Splendid and the Vile", author: "Erik Larson", price: 17.50, category: "History", color: "#576c59", accent: "WINSTON CHURCHILL", ornament: "✳", tag: "" },
  { title: "Hidden Figures", author: "Margot Lee Shetterly", price: 16.25, category: "History", color: "#506683", accent: "THE AMERICAN DREAM", ornament: "✦", tag: "New arrival" }
];

const bookGrid = document.querySelector("#book-grid");
const searchInput = document.querySelector("#book-search");
const categoryFilter = document.querySelector("#category-filter");
const emptyState = document.querySelector("#empty-state");
const cartCount = document.querySelector("#cart-count");
let cartTotal = 0;

function renderBooks() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;
  const filteredBooks = books.filter((book) => {
    const matchesTitle = book.title.toLowerCase().includes(searchTerm);
    const matchesCategory = selectedCategory === "all" || book.category === selectedCategory;
    return matchesTitle && matchesCategory;
  });

  bookGrid.innerHTML = filteredBooks.map((book) => `
    <article class="book-card">
      <div class="book-cover-wrap">
        ${book.tag ? `<span class="book-tag">${book.tag}</span>` : ""}
        <div class="book-cover" style="background:${book.color}">
          <span class="book-cover-ornament" aria-hidden="true">${book.ornament}</span>
          <span class="book-cover-title">${book.title}</span>
          <span class="book-cover-subtitle">${book.accent}</span>
        </div>
      </div>
      <div class="book-details">
        <div class="book-title-row"><h3 class="book-title">${book.title}</h3><span class="book-price">$${book.price.toFixed(2)}</span></div>
        <p class="book-author">by ${book.author} <span aria-hidden="true">·</span> ${book.category}</p>
        <button class="add-to-cart" type="button" aria-label="Add ${book.title} to cart">Add to bag <span aria-hidden="true">+</span></button>
      </div>
    </article>
  `).join("");

  emptyState.hidden = filteredBooks.length > 0;
  bookGrid.hidden = filteredBooks.length === 0;
}

searchInput.addEventListener("input", renderBooks);
categoryFilter.addEventListener("change", renderBooks);

document.querySelectorAll(".category-card").forEach((card) => {
  card.addEventListener("click", () => {
    categoryFilter.value = card.dataset.category;
    renderBooks();
    document.querySelector("#books").scrollIntoView({ behavior: "smooth" });
  });
});

bookGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-to-cart");
  if (!button) return;

  cartTotal += 1;
  cartCount.textContent = cartTotal;
  button.classList.add("added");
  button.innerHTML = "Added to bag <span aria-hidden=\"true\">✓</span>";
  button.setAttribute("aria-label", "Added to bag");
  window.setTimeout(() => {
    if (!button.isConnected) return;
    button.classList.remove("added");
    button.innerHTML = "Add to bag <span aria-hidden=\"true\">+</span>";
    button.setAttribute("aria-label", `Add ${button.closest(".book-card").querySelector(".book-title").textContent} to cart`);
  }, 1200);
});

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const fields = [
  { input: document.querySelector("#contact-name"), error: document.querySelector("#name-error"), message: "Please enter your name (at least 2 characters)." },
  { input: document.querySelector("#contact-email"), error: document.querySelector("#email-error"), message: "Please enter a valid email address." },
  { input: document.querySelector("#contact-message"), error: document.querySelector("#message-error"), message: "Please write a message (at least 10 characters)." }
];

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";
  formStatus.classList.remove("error");

  let firstInvalidField = null;
  fields.forEach(({ input, error, message }) => {
    const valid = input.checkValidity();
    input.setAttribute("aria-invalid", String(!valid));
    error.textContent = valid ? "" : message;
    if (!valid && firstInvalidField === null) firstInvalidField = input;
  });

  if (firstInvalidField) {
    formStatus.textContent = "Please check the highlighted fields and try again.";
    formStatus.classList.add("error");
    firstInvalidField.focus();
    return;
  }

  formStatus.textContent = "Thanks for your note! We’ll be in touch soon.";
  contactForm.reset();
  fields.forEach(({ input }) => input.removeAttribute("aria-invalid"));
});

fields.forEach(({ input, error }) => {
  input.addEventListener("input", () => {
    if (input.checkValidity()) {
      input.removeAttribute("aria-invalid");
      error.textContent = "";
    }
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("open", !isOpen);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

renderBooks();
