const tryBtn = document.getElementById("tryBtn");
const daftarBtn = document.getElementById("daftarBtn");
const contactSection = document.getElementById("contact");

tryBtn ? .addEventListener("click", () => contactSection.scrollIntoView({ behavior: 'smooth' }));
daftarBtn ? .addEventListener("click", () => contactSection.scrollIntoView({ behavior: 'smooth' }));

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("formMsg").textContent = "✅ Data berhasil dikirim! Kami akan menghubungi Anda.";
    this.reset();
});