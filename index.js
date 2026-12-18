// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
});
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
}));

// Theme toggle (remembers choice)
const themeBtn = document.getElementById("themeBtn");
const root = document.documentElement;
function setTheme(t) {
    root.setAttribute("data-theme", t);
    themeBtn.innerHTML = t === "dark" ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    try { localStorage.setItem("theme", t); } catch (e) { }
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) { }
setTheme(saved || "dark");
themeBtn.addEventListener("click", () => setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark"));

// Scroll reveal
const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Active nav link on scroll
const links = [...navLinks.querySelectorAll("a")];
const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
        }
    });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("section[id]").forEach(s => spy.observe(s));

// Contact form: opens the visitor's email app with the message pre-filled (no setup needed)
document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const f = new FormData(this);
    const body = `${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`;
    window.location.href = "mailto:arunapatil111987@gmail.com?subject=" +
        encodeURIComponent(f.get("subject")) + "&body=" + encodeURIComponent(body);
    document.getElementById("form-status").textContent = "Opening your email app…";
    this.reset();
});
