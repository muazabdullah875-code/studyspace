
// Current date
const dateElement = document.getElementById("currentDate");

dateElement.textContent = new Date().toLocaleDateString("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric"
});

// Toast notification
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// Tool card interactions
document.querySelectorAll(".tool-card").forEach(card => {
  card.addEventListener("click", () => {
    const toolName = card.dataset.tool;
    showToast(toolName + " is ready to be developed!");
  });
});

// Search tools
const searchInput = document.getElementById("searchInput");
const toolCards = document.querySelectorAll(".tool-card");
const noResults = document.getElementById("noResults");

searchInput.addEventListener("input", () => {
  const searchValue = searchInput.value.toLowerCase();
  let visibleCount = 0;

  toolCards.forEach(card => {
    const toolName = card.dataset.tool.toLowerCase();
    const matches = toolName.includes(searchValue);

    card.style.display = matches ? "block" : "none";

    if (matches) visibleCount++;
  });

  noResults.hidden = visibleCount !== 0;
});

// Sidebar navigation
document.querySelectorAll(".nav-item").forEach(item => {
  item.addEventListener("click", event => {
    event.preventDefault();

    document.querySelectorAll(".nav-item").forEach(nav => {
      nav.classList.remove("active");
    });

    item.classList.add("active");

    const pageName = item.querySelector("span").textContent;
    showToast(pageName + " selected");
  });
});

// Dark mode toggle
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  themeToggle.textContent = isDark ? "☾" : "☼";

  showToast(isDark ? "Dark mode enabled" : "Light mode enabled");
});

// Focus button
document.getElementById("focusButton").addEventListener("click", () => {
  showToast("Your focus session is ready!");
});
