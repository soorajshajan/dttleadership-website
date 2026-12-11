/* ==========================================================
   SITE SETTINGS: the only things you normally need to edit
   ========================================================== */

// Your Calendly event link, copied from Calendly.
// Example: "https://calendly.com/your-name/15min"
// Until this is set, the booking section shows an "email me" message instead.
const CALENDLY_URL = "https://calendly.com/soorajshajan/30min";

// Your LinkedIn page URL, e.g. "https://www.linkedin.com/in/your-name/".
// Leave empty ("") to hide the LinkedIn icon.
const LINKEDIN_URL = "";

/* ==========================================================
   You shouldn't need to change anything below this line.
   ========================================================== */

// Current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
});

// LinkedIn icon
if (LINKEDIN_URL) {
  const li = document.getElementById("linkedin-link");
  li.href = LINKEDIN_URL;
  li.hidden = false;
}

// Calendly booking calendar
if (!CALENDLY_URL) {
  document.getElementById("cal-fallback").hidden = false;
} else {
  document.getElementById("cal-direct-link").href = CALENDLY_URL;
  document.getElementById("cal-direct").hidden = false;

  // Brand colors + hide the cookie banner inside the calendar
  const sep = CALENDLY_URL.includes("?") ? "&" : "?";
  const widget = document.createElement("div");
  widget.className = "calendly-inline-widget";
  widget.dataset.url = CALENDLY_URL + sep + "hide_gdpr_banner=1&primary_color=0c2d57";
  widget.style.minWidth = "320px";
  widget.style.height = "700px";
  document.getElementById("cal-inline").appendChild(widget);

  // Official Calendly embed script
  const s = document.createElement("script");
  s.src = "https://assets.calendly.com/assets/external/widget.js";
  s.async = true;
  document.head.appendChild(s);
}
