// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
const isOpen = navLinks.classList.toggle("open");

menuToggle.setAttribute("aria-expanded", isOpen);
menuToggle.setAttribute(
"aria-label",
isOpen ? "Close navigation menu" : "Open navigation menu"
);
});

// CLOSE MENU AFTER CLICKING A LINK
document.querySelectorAll(".nav-links a").forEach(link => {
link.addEventListener("click", () => {
navLinks.classList.remove("open");
menuToggle.setAttribute("aria-expanded", "false");
menuToggle.setAttribute("aria-label", "Open navigation menu");
});
});

// AUTOMATIC COPYRIGHT YEAR
document.getElementById("year").textContent =
new Date().getFullYear();

// CONTACT FORM
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
event.preventDefault();

const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const service = document.getElementById("service").value;
const message = document.getElementById("message").value.trim();

const subject = encodeURIComponent(
"Website Inquiry - " + service
);

const body = encodeURIComponent(
"Hello MN Nice Trucking,\n\n" +
"Name: " + name + "\n" +
"Customer Email: " + email + "\n" +
"Service Needed: " + service + "\n\n" +
"Message:\n" + message + "\n\n" +
"Sent through the MN Nice Trucking website."
);

const emailLink =
"mailto:mnnicetrucking@gmail.com" +
"?subject=" + subject +
"&body=" + body;

window.location.href = emailLink;
});
