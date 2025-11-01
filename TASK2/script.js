function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

document.getElementById("applyForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("🎉 Thank you for applying to Owl AI! Our team will review your submission soon.");
});
