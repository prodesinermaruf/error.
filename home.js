// Sidebar toggle
function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("active");
}

// Settings popup toggle
const settingsBtn = document.getElementById("settingsBtn");
const settingsPopup = document.getElementById("settingsPopup");

settingsBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  settingsPopup.classList.toggle("show");
});

document.addEventListener("click", (e) => {
  if (!settingsPopup.contains(e.target) && e.target !== settingsBtn) {
    settingsPopup.classList.remove("show");
  }
});

// 🌙 Dark / ☀️ Light Mode
function setDarkMode() {
  document.body.classList.add("dark");
  document.body.classList.remove("light");
}
function setLightMode() {
  document.body.classList.add("light");
  document.body.classList.remove("dark");
}

// 📄 Load pages dynamically
function loadPage(page, btn) {
  fetch(page)
    .then(res => res.text())
    .then(data => {
      document.getElementById("mainContent").innerHTML = data;

      // Change active button
      document.querySelectorAll("nav button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    })
    .catch(() => {
      document.getElementById("mainContent").innerHTML =
        "<h3 style='color:red;'>⚠️ Page not found!</h3>";
    });
}
