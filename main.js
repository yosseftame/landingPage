const btn = document.getElementById("menu-btn");
const menu = document.getElementById("mobile-menu");
const links = document.querySelectorAll(".mobile-link");

// وظيفة فتح وإغلاق القائمة
btn.addEventListener("click", () => {
  menu.classList.toggle("hidden");
});

// إغلاق القائمة تلقائياً عند الضغط على أي لينك
links.forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.add("hidden");
  });
});
