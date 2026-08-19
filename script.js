const app = document.getElementById("app");
const navLinks = document.querySelectorAll("nav a");

const pages = {
    home: `
        <section class="page">
            <h2>Welcome to the SPA</h2>
            <p>
                This is a Single Page Application simulation created
                for the YUVA Frontend Web Development Internship.
            </p>
            <p>
                The content changes dynamically without reloading the
                complete webpage.
            </p>
        </section>
    `,

    about: `
        <section class="page">
            <h2>About This Project</h2>
            <p>
                This project demonstrates client-side routing,
                DOM manipulation, browser history, and dynamic
                content loading using JavaScript.
            </p>
            <p>
                Different sections are displayed without a full
                page refresh.
            </p>
        </section>
    `,

    services: `
        <section class="page">
            <h2>Services</h2>
            <ul>
                <li>Frontend Web Development</li>
                <li>Responsive Web Design</li>
                <li>JavaScript Development</li>
                <li>Single Page Application Design</li>
            </ul>
        </section>
    `,

    contact: `
        <section class="page">
            <h2>Contact</h2>

            <form id="contactForm">
                <label for="name">Name:</label>
                <input type="text" id="name" required>

                <label for="email">Email:</label>
                <input type="email" id="email" required>

                <label for="message">Message:</label>
                <textarea id="message" rows="4" required></textarea>

                <button type="submit">Send Message</button>
            </form>
        </section>
    `
};

function loadPage(pageName, addToHistory = true) {
    const page = pages[pageName] || pages.home;

    app.innerHTML = page;

    navLinks.forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.page === pageName
        );
    });

    if (addToHistory) {
        history.pushState(
            { page: pageName },
            "",
            "#" + pageName
        );
    }

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {
            event.preventDefault();

            alert("Thank you! Your message has been submitted.");
            contactForm.reset();
        });
    }
}

navLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        const pageName = this.dataset.page;
        loadPage(pageName);
    });
});

window.addEventListener("popstate", function() {
    const pageName = location.hash.substring(1) || "home";
    loadPage(pageName, false);
});

const initialPage = location.hash.substring(1) || "home";
loadPage(initialPage, false);