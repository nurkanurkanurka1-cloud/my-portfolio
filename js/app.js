const themeBtn = document.getElementById("themeBtn");

// Колдонуучунун мурунку тандоосун сактоо (кааласаңыз)
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

themeBtn?.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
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
  const BOT_TOKEN = "9131241681:AAGUSeHqQvzR7JKSfojCdcEfKmE5VdN4kOk";
const CHAT_ID = "6392808865";

const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const text = `📩 Сайттан жаңы кайрылуу\nАты: ${name}\nEmail: ${email}`;

  statusEl.textContent = "Жөнөтүлүүдө...";

  try {
    const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: text
      })
    });

    if (response.ok) {
      statusEl.textContent = "Билдирүү Telegram'га ийгиликтүү жөнөтүлдү!";
      form.reset();
    } else {
      statusEl.textContent = "Ката кетти. BOT_TOKEN же CHAT_ID текшериңиз.";
    }
  } catch (error) {
    statusEl.textContent = "Тармак катасы. Кийинчерээк кайра аракет кылыңыз.";
  }
});
