// MOBILE MENU TOGGLE
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");

if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener("click", () => {
    mobileNav.classList.toggle("show");
  });
}

// MOBILE SEARCH SCROLL
const mobileSearchBtn = document.getElementById("mobileSearchBtn");
const searchForm = document.getElementById("searchForm");

if (mobileSearchBtn && searchForm) {
  mobileSearchBtn.addEventListener("click", () => {
    searchForm.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  });
}

// SEARCH FORM
if (searchForm) {
  searchForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const searchInput = document.getElementById("searchInput").value.trim();
    const searchCategory = document.getElementById("searchCategory").value;

    if (searchInput === "") {
      alert("Please enter something to search.");
      return;
    }

    alert(`Searching for "${searchInput}" in "${searchCategory}"`);
  });
}