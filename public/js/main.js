// public/js/main.js
import links from "./links.js";

// HERO buttons
document.querySelectorAll(".hero .buttons a").forEach((btn) => {
  const type = btn.dataset.type;
  if (type && links[type]) btn.href = links[type];
});

// ABOUT profile image
const profileImg = document.querySelector(".about-content .profile-img");
if (profileImg) profileImg.src = links.profileImg;

// PROJECT CARDS
const projectGrid = document.querySelector(".project-grid");
if (projectGrid) {
  projectGrid.innerHTML = ""; // clear existing
  links.projects.forEach((p) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" />
      <h3>${p.name}</h3>
      <p>${p.description}</p>
      <div class="card-links">
        <a href="${p.github}" target="_blank">GitHub</a>
      </div>
    `;
    projectGrid.appendChild(card);
  });
}

// CONTACT EMAIL
const contactEmail = document.getElementById("contactEmail");
if (contactEmail) contactEmail.href = `mailto:${links.contactEmail}`;

// CONTACT FORM
const form = document.getElementById("contactForm");
const msg = document.getElementById("formMessage");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    msg.textContent = "Thank you! Your message has been received.";
    form.reset();
  });
}


// Select all buttons on the page with data-type attribute
document.querySelectorAll("a[data-type]").forEach((btn) => {
  const type = btn.dataset.type;
  if (type && links[type]) btn.href = links[type];
});

document.querySelectorAll("img[data-type]").forEach((img) => {
  const type = img.dataset.type;
  if (type && links[type]) btn.href = links[type];
});