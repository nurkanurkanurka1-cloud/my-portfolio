const themeBtn = document.getElementById("themeBtn");

// Колдонуучунун мурунку тандоосун сактоо (кааласаңыз)
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

themeBtn?.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  if (name.length < 2 || !email.includes("@")) {
    status.textContent = "Ката: атыңызды жана туура email жазыңыз!";
  } else {
    status.textContent = `Рахмат, ${name}! Билдирүүңүз кабыл алынды.`;
    form.reset();
  }
});
