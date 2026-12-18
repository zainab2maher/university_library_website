const contactForm = document.getElementById("contactForm");
const result = document.getElementById("result");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {
            result.textContent = "Please fill in all fields.";
            result.className = "error-message";
            return;
        }

        result.textContent = "Thank you, " + name + "! Your message has been received.";
        result.className = "success-message";

        contactForm.reset();
    });
}
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
        mainNav.classList.toggle("active");
    });
}
const searchInput = document.getElementById('searchInput');
const articles = document.querySelectorAll('.categories article');

if (searchInput) {
    searchInput.addEventListener('keyup', function () {
        const filter = searchInput.value.toLowerCase();
        articles.forEach(article => {
            const text = article.textContent.toLowerCase();
            article.style.display = text.includes(filter) ? 'flex' : 'none';
        });
    });
}

articles.forEach(article => {
    article.addEventListener('click', () => {
        const title = article.querySelector('h3').textContent;
        alert('Opening ' + title + ' section...');
    });
});

const borrowForm = document.getElementById("borrowForm");
if (borrowForm) {
    borrowForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("studentName").value;
        const book = document.getElementById("bookTitle").value;
        document.getElementById("borrowMessage").textContent = "Thank you " + name + "! Your request to borrow '" + book + "' has been submitted.";
        this.reset();
    });
}
