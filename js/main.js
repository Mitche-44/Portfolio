// Mobile menu
const hamburger = document.querySelector(".hamburger");
const menu = document.getElementById("nav-menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  hamburger.setAttribute("aria-expanded", String(open));
  hamburger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

hamburger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

// Highlight the nav link for the section in view
const links = [...menu.querySelectorAll('a[href^="#"]')];
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((l) =>
        l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`)
      );
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
links.forEach((l) => {
  const section = document.querySelector(l.getAttribute("href"));
  if (section) observer.observe(section);
});

// Contact form: sends the message straight to my inbox (via Web3Forms)
const form = document.getElementById("contact-form");
const note = document.getElementById("form-message");
const EMAIL = "mitchellngetich24@gmail.com";

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  const label = btn.textContent;
  btn.disabled = true;
  btn.textContent = "Sending...";
  note.textContent = "";
  note.className = "form-message";

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form),
    });
    const data = await res.json().catch(() => ({}));
    console.log("FormSubmit response:", res.status, data);
    if (!res.ok || String(data.success) !== "true") {
      throw new Error(data.message || `Request failed (${res.status})`);
    }

    note.textContent = "Thanks! Your message was sent. I'll get back to you soon.";
    note.classList.add("success");
    form.reset();
  } catch (err) {
    console.error("Contact form error:", err);
    note.textContent = `Sorry, the message could not be sent (${err.message}). Please email me directly at ${EMAIL}.`;
    note.classList.add("error");
  } finally {
    btn.disabled = false;
    btn.textContent = label;
  }
});