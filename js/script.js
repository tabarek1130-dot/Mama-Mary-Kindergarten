const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === ""  email === ""  subject === "" || message === "") {
    formMessage.textContent = "يرجى ملء جميع الحقول قبل الإرسال.";
    formMessage.style.color = "red";
    return;
  }

  formMessage.textContent = "تم إرسال رسالتك بنجاح! شكراً لتواصلك مع روضة ماما ماري.";
  formMessage.style.color = "green";
  form.reset();
});