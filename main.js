const start = new Date("2025-08-18T12:30:00");
const [gun, saat, dakika, saniye] = ["gun", "saat", "dakika", "saniye"].map(id => document.getElementById(id));
const pad = n => String(n).padStart(2, "0");

function updateCounter() {
    const seconds = Math.floor((Date.now() - start) / 1000);

    gun.textContent = Math.floor(seconds / 86400);
    saat.textContent = pad(Math.floor(seconds / 3600) % 24);
    dakika.textContent = pad(Math.floor(seconds / 60) % 60);
    saniye.textContent = pad(seconds % 60);
}

updateCounter();
setInterval(updateCounter, 1000);

const card = document.querySelector(".card");
card.addEventListener("click", () => {
    const open = card.getAttribute("aria-expanded") !== "true";
    card.setAttribute("aria-expanded", open);
    card.setAttribute("aria-label", open ? "Kedi mevsimi gelmişşş!" : "Sürpriz kartı");
});
