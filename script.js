// Esperar que el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const menuToggle = document.getElementById("menuToggle");
  const themeToggle = document.getElementById("themeToggle");
  const metricCards = document.querySelectorAll(".metric-card");

  /* ==========
     SIDEBAR: MENÚ HAMBURGUESA
     ========== */
  menuToggle.addEventListener("click", () => {
    body.classList.toggle("sidebar-open");
  });

  /* ==========
     TEMA CLARO / OSCURO (con localStorage)
     ========== */
  const savedTheme = localStorage.getItem("dashboard-theme");
  if (savedTheme === "dark") {
    body.classList.add("theme-dark");
    themeToggle.textContent = "☀️";
  }

  themeToggle.addEventListener("click", () => {
    const isDark = body.classList.toggle("theme-dark");
    themeToggle.textContent = isDark ? "☀️" : "🌙";
    localStorage.setItem("dashboard-theme", isDark ? "dark" : "light");
  });

  /* ==========
     MICRO-INTERACCIÓN: ESTADO "LOADING"
     Simulamos carga inicial de las metric cards
     ========== */
  setTimeout(() => {
    metricCards.forEach((card) => card.classList.remove("loading"));
  }, 1200);
});
